// srv/scheduler.js
const cron = require("node-cron");
const {
  getEmails,
  moveEmail,
  markEmailAsRead
} = require("./lib/emailReceiver");
const { sendEmailWithCV } = require("./lib/emailSender");
const { standardizeJobOffer, compareCVWithJob, classifyEmail, rateJobOffer, generateCoverLetter } = require("./lib/openAIService");
const { createHubspotDeal, getContactIdByEmail, createHubspotContact, updateHubspotDealStage } = require("./lib/hubspotService");
const { getEmployeeProfiles } = require("./hana-service"); // Import der Funktion zum Abrufen der Mitarbeiterprofile
const { fetchJobOfferFromURL, fetchMessageFromFreelancermap } = require("./lib/webScrapper");
const { getDomainFromCompanyName, getEmailFromNameAndDomain } = require("./lib/hunterIO");
const crypto = require('crypto'); // Für die Erstellung eines Hashes

// Liste zur Speicherung der Hashes von Jobtiteln
let recentJobHashes = [];
let titleLock = false;


/**
 * Normalisiert den Titel oder Betreff, indem unnötige Leerzeichen entfernt und alles in Kleinbuchstaben umgewandelt wird.
 * Erstellt dann einen Hash des normalisierten Titels.
 *
 * @param {string} title - Der Titel oder Betreff des Jobangebots.
 * @returns {string} - Der Hash des normalisierten Titels.
 */
const generateHash = (title) => {
  const normalizedTitle = title
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();

  return crypto.createHash('sha256').update(normalizedTitle).digest('hex');
};

/**
 * Überprüft, ob ein Jobtitel bereits in der Liste der kürzlich verarbeiteten Titel-Hashes vorhanden ist.
 * Fügt neue Hashes hinzu und entfernt den ältesten Eintrag, wenn die Liste mehr als 20 Hashes enthält.
 *
 * @param {string} title - Der Titel des Jobangebots.
 * @returns {boolean} - True, wenn der Hash des Titels bereits vorhanden ist; ansonsten False.
 */
const isDuplicateJobTitle = async (title) => {
  // Warten, bis der Lock freigegeben wird
  while (titleLock) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  titleLock = true;

  const hash = generateHash(title);

  if (recentJobHashes.includes(hash)) {
    titleLock = false;
    return true;
  }

  // Füge den neuen Hash zur Liste hinzu
  recentJobHashes.push(hash);

  // Entferne den ältesten Hash, wenn die Liste mehr als 20 Einträge hat
  if (recentJobHashes.length > 20) {
    recentJobHashes.shift();
  }

  titleLock = false;
  return false;
};

/**
 * Verarbeitet ein Jobangebot, bewertet es, vergleicht es mit Kandidatenprofilen und leitet gegebenenfalls weitere Schritte ein.
 *
 * @param {string} jobOfferText - Der Text des Jobangebots, der bewertet und mit Kandidatenprofilen abgeglichen werden soll.
 * @param {object} originalJobOffer - Das ursprüngliche Jobangebot-Objekt, das Informationen wie Firma und Ansprechpartner enthält.
 * 
 * @returns {object|null} Das Ergebnis des Abgleichs, einschließlich des besten Kandidaten und des standardisierten Jobangebots,
 *                        oder null, wenn kein passender Kandidat gefunden wurde.
 */
const processJobOffer = async (jobOfferText, originalJobOffer, testing = false) => {
  try {
    // Bewertet das Jobangebot und gleicht es mit Kandidatenprofilen ab
    const result = await rateAndMatchJobOffer(jobOfferText);

    // Überprüfen, ob ein passendes Ergebnis gefunden wurde
    if (!result) {
      console.log('No suitable match found.');
      return null;
    }

    let { bestMatch, standardizedJobOffer } = result;

    // Setzen von fehlenden Informationen aus dem originalen Jobangebot
    standardizedJobOffer = {
      ...standardizedJobOffer,
      company: standardizedJobOffer.company || originalJobOffer.company || '',
      contact: standardizedJobOffer.contact || originalJobOffer.contact_person || '',
      duration: standardizedJobOffer.duration || originalJobOffer.duration || '',
      start_date: standardizedJobOffer.start_date || originalJobOffer.start_date || '',
      title: originalJobOffer.title || standardizedJobOffer.title || '',
      contact_email: standardizedJobOffer.contact_email || originalJobOffer.contact_email || ''
    };

    // Hunter.io Integration, wenn keine E-Mail vorhanden ist
    if (!standardizedJobOffer.contact_email && standardizedJobOffer.company && standardizedJobOffer.contact) {
      console.log('E-Mail-Adresse fehlt. Versuche, diese über Hunter.io zu ermitteln...');
      const domain = originalJobOffer.contact_email
        ? originalJobOffer.contact_email.split('@')[1].trim()
        : await getDomainFromCompanyName(standardizedJobOffer.company);

      if (domain) {
        const [firstName, lastName] = standardizedJobOffer.contact.split(' ');
        const email = await getEmailFromNameAndDomain(firstName, lastName, domain);
        if (email) {
          standardizedJobOffer.contact_email = email;
          console.log(`E-Mail-Adresse gefunden: ${email}`);
        } else {
          console.log('Konnte keine E-Mail-Adresse über Hunter.io finden.');
        }
      }
    }

    console.log(`Best Match is ${bestMatch.cv.prename} with a match percentage of ${bestMatch.comparison.overall_match_percentage}%.`);
    console.log('Standardized Job Offer:', standardizedJobOffer);

    // Weiterverarbeitung basierend auf dem Matching-Ergebnis
    if (bestMatch.comparison.overall_match_percentage >= 80) {
      const send = bestMatch.comparison.overall_match_percentage >= 90;

      const coverLetter = await generateCoverLetter(bestMatch.cv, standardizedJobOffer);
      let contactId = standardizedJobOffer.contact_email ? await getContactIdByEmail(standardizedJobOffer.contact_email) : null;

      if (!contactId && standardizedJobOffer.contact_email && !testing) {
        console.log(`Kein Kontakt mit der E-Mail ${standardizedJobOffer.contact_email} gefunden.`);
        contactId = await createHubspotContact({
          email: standardizedJobOffer.contact_email,
          firstName: standardizedJobOffer.contact.split(' ')[0],
          lastName: standardizedJobOffer.contact.split(' ').slice(1).join(' ')
        });

        if (!contactId) {
          console.error(`Fehler beim Erstellen eines neuen Kontakts für die E-Mail ${standardizedJobOffer.contact_email}.`);
          return;
        }
        console.log(`Neuer Kontakt mit der ID ${contactId} für die E-Mail ${standardizedJobOffer.contact_email} erstellt.`);
      }

      let deal;
      if (contactId) {
        deal = await createHubspotDeal({
          dealname: standardizedJobOffer.title,
          amount: 0,
          closedate: new Date().toISOString(),
          dealstage: "711023577",
          pipeline: "463243228",
        }, contactId);

        if (!deal) {
          console.error(`Fehler beim Erstellen des Deals für die Kontakt-ID ${contactId}.`);
          return;
        }

        console.log(`Deal mit der ID ${deal.id} für die Kontakt-ID ${contactId} erstellt.`);
      }

      await sendEmailWithCV(
        bestMatch.cv.employee_ID,
        standardizedJobOffer.contact_email || 'anke.trindler@ruffconsult.de',
        standardizedJobOffer.title,
        coverLetter.cover_letter,
        jobOfferText,
        send,
        bestMatch.comparison.overall_match_percentage
      );

      if (deal && standardizedJobOffer.contact_email) {
        await updateHubspotDealStage(deal.id, "711023577");
        console.log('Bewerbung erfolgreich versendet.');
        console.log(`Dealstage des Deals mit der ID ${deal.id} wird auf "Mail gesendet" angepasst.`);
      } else {
        console.log('Keine Kontakt Mail vorhanden. Bewerbung wird als Entwurf gespeichert.');
      }
    } else {
      console.log(`Best match could not meet the threshold with a match percentage of: ${bestMatch.comparison.overall_match_percentage}`);
    }

    return result;
  } catch (error) {
    console.error('Error processing job offer:', error);
    return null;
  }
};




/**
 * Bewertet ein Jobangebot, standardisiert es, und gleicht es mit vorhandenen Mitarbeiterprofilen ab,
 * um den besten Kandidaten für das Jobangebot zu finden.
 *
 * @param {string} jobOfferText - Der Text des Jobangebots, der bewertet und mit Kandidatenprofilen abgeglichen werden soll.
 * 
 * @returns {object|null} Ein Objekt, das den besten Kandidaten (basierend auf dem Abgleich) und das standardisierte Jobangebot enthält,
 *                        oder null, wenn das Jobangebot die Bewertungsanforderungen nicht erfüllt.
 */
const rateAndMatchJobOffer = async (jobOfferText) => {
  try {
    // Bewertet das Jobangebot und ermittelt einen Übereinstimmungsprozentsatz
    const jobRating = await rateJobOffer(jobOfferText);
    console.log(`Job score is ${jobRating.job_match_percentage}%`);

    // Überprüft, ob das Jobangebot die Mindestanforderungen erfüllt (mindestens 77% Übereinstimmung)
    if (jobRating.job_match_percentage < 77) {
      console.log(`Job did not meet the threshold with a score of ${jobRating.job_match_percentage}%`);
      return null;
    }

    // Standardisiert das Jobangebot für den weiteren Abgleich
    console.log(`Standardizing Job offer...`);
    const standardizedJobOffer = await standardizeJobOffer(jobOfferText);

    // Ruft die Profile der Mitarbeiter ab, um sie mit dem Jobangebot zu vergleichen
    console.log(`Fetching CVs from database...`);
    const cvs = await getEmployeeProfiles();

    // Vergleicht das standardisierte Jobangebot mit jedem Mitarbeiterprofil und sammelt die Ergebnisse
    console.log(`Comparing CVs with Job offer...`);
    const comparisonResults = await Promise.all(cvs.map(async (cv) => {
      const comparison = await compareCVWithJob(cv, standardizedJobOffer);
      return { cv, comparison };
    }));

    // Ermittelt das beste Matching-Ergebnis (den Kandidaten mit der höchsten Übereinstimmung)
    console.log(`Calculating best match...`);
    const bestMatch = comparisonResults.reduce((best, current) => {
      return current.comparison.overall_match_percentage > best.comparison.overall_match_percentage ? current : best;
    }, { comparison: { overall_match_percentage: 0 } });

    // Gibt das beste Matching-Ergebnis und das standardisierte Jobangebot zurück
    return { bestMatch, standardizedJobOffer };
  } catch (error) {
    console.error('Error in rateAndMatchJobOffer:', error);
    return null;
  }
};

module.exports = {

  init() {
    cron.schedule("*/10 * * * *", async () => {
      console.log("Running the email fetch task every 10 minutes");

      try {
        const emails = await getEmails();

        processMails(emails);
      } catch (error) {
        console.error("Error fetching emails:", error);
      }
    });

  },


  async processMails(emails, testing = false) {


    try {


      if (emails.length > 0) {
        console.log(`Fetched ${emails.length} new emails`);
        for (const email of emails) {
          const classification = await classifyEmail(email.body);

          if (classification.ergebnis === 3) {
            console.log(`Keine relevante Mail.`);
            if (!testing) {
              await markEmailAsRead(email.id);
              await moveEmail(email.id);
            }
            continue;
          }

          const results = []; // Array zum Sammeln der Ergebnisse

          if (classification.ergebnis === 1) { //Mail enthält mehrere Jobangebote
            await processUrls(classification.urls, results);
          } else if (classification.ergebnis === 2) { //Mail ist eine Nachricht mit einem Jobangebot
            const cleanSubject = email.subject.replace(/^WG:\s*/i, '').trim();

            const isDuplicate = await isDuplicateJobTitle(cleanSubject);
            if (isDuplicate) {
              console.log(`Jobtitel "${cleanSubject}" wurde bereits verarbeitet. Überspringe diesen Job.`);
              if (!testing) {
                await markEmailAsRead(email.id);
                await moveEmail(email.id);
              }
              continue;
            }

            await processEmailWithoutUrl(email, classification.urls, cleanSubject, results, testing);
          }

          if (results.length === 0) {
            console.log("Mail's jobs couldn't meet the threshold or are not relevant.");
          }

          if (!testing) {
            await markEmailAsRead(email.id);
            await moveEmail(email.id);
          }
        }
      } else {
        console.log("No new emails");
      }
    } catch (error) {

    }

  }
};

/**
 * Prozessiert URLs und fügt Ergebnisse zum results Array hinzu.
 */
async function processUrls(urls, results) {
  for (const urlObj of urls) {
    const jobOffer = await fetchJobOfferFromURL(urlObj.url);
    // Verwende await, um sicherzustellen, dass die Duplikatsprüfung korrekt funktioniert
    const isDuplicate = await isDuplicateJobTitle(jobOffer.title);

    if (isDuplicate) {
      console.log(`Jobtitel "${jobOffer.title}" wurde bereits verarbeitet. Überspringe diesen Job.`);
      continue;
    }
    const result = await processJobOffer(jobOffer.description, jobOffer, testing);
    if (result) {
      results.push(result);
    }
  }
}

/**
 * Prozessiert eine E-Mail ohne URL und fügt Ergebnisse zum results Array hinzu.
 */
async function processEmailWithoutUrl(email, urls, cleanSubject, results, testing = false) {
  for (const urlObj of urls) {
    if (urlObj.url.includes('freelancermap.de')) {
      let successfullyProcessed = false;
      try {
        const jobOffer = await fetchMessageFromFreelancermap(urlObj.url, email.subject, testing);
        const result = await processJobOffer(jobOffer.description, jobOffer, testing);
        if (jobOffer) {
          successfullyProcessed = true;
        }
        if (result) {
          results.push(result);
        }
      } catch (error) {
        console.error("Error scraping message from freelancermap.de:", error);
      }
      if (!successfullyProcessed) {
        const jobOffer = { title: cleanSubject, description: email.body };
        const result = await processJobOffer(jobOffer.description, jobOffer, testing);
        if (result) {
          results.push(result);
        }
      }
    } else {
      const jobOffer = { title: cleanSubject, description: email.body };
      const result = await processJobOffer(jobOffer.description, jobOffer, testing);
      if (result) {
        results.push(result);
      }
    }
  }
}
