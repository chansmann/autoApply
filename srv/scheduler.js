// srv/scheduler.js
const cron = require("node-cron");
const {
  getEmails,
  moveEmail,
  markEmailAsRead
} = require("./lib/emailReceiver");
const { sendEmailWithCV } = require("./lib/emailSender");
const { standardizeJobOffer, compareCVWithJob, classifyEmail, rateJobOffer, generateCoverLetter } = require("./lib/openAIService");
const { createHubspotDeal, getContactIdByEmail, createHubspotContact, updateHubspotDealStage, createHubspotCompany, getCompanyIdByDomain, createDealNote } = require("./lib/hubspotService");
const { getEmployeeProfiles } = require("./hana-service"); // Import der Funktion zum Abrufen der Mitarbeiterprofile
const { fetchJobOfferFromURL, fetchMessageFromFreelancermap } = require("./lib/webScrapper");
const { getDomainFromCompanyName, getEmailFromNameAndDomain } = require("./lib/hunterIO");
const crypto = require('crypto'); // Für die Erstellung eines Hashes

const hubspot = require('@hubspot/api-client');
const hubspotClient = new hubspot.Client({ "accessToken": process.env.HUBSPOT_API_KEY });

// Liste zur Speicherung der Hashes von Jobtiteln
let recentJobHashes = [];

const consulant_rates =
{
  ruff: 150,
  badura: 125,
  kunzmann: 125,
  stiffel: 125,
  heckfuss: 125,
  tisch: 120,
  hansmann: 110,
  donninger: 100,
  aydin: 100
}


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
const isDuplicateJobTitle = (title) => {

  const hash = generateHash(title);

  if (recentJobHashes.includes(hash)) {
    return true;
  }

  // Füge den neuen Hash zur Liste hinzu
  recentJobHashes.push(hash);

  // Entferne den ältesten Hash, wenn die Liste mehr als 20 Einträge hat
  if (recentJobHashes.length > 20) {
    recentJobHashes.shift();
  }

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
          standardizedJobOffer.contact_email = originalJobOffer.contact_email || '';
        }
      }
    }else{
      standardizedJobOffer.contact_email = originalJobOffer.contact_email || ''
    }

    let domain = standardizedJobOffer.contact_email ? standardizedJobOffer.contact_email.split('@')[1].trim() : '';
    if (!domain) {
      domain = originalJobOffer.contact_email ? originalJobOffer.contact_email.split('@')[1].trim() : '';
    }
    console.log(`Best Match is ${bestMatch.cv.prename} with a match percentage of ${bestMatch.comparison.overall_match_percentage}%.`);
    console.log('Standardized Job Offer:', standardizedJobOffer);

    // Weiterverarbeitung basierend auf dem Matching-Ergebnis
    if (bestMatch.comparison.overall_match_percentage >= 80) {
      const send = bestMatch.comparison.overall_match_percentage >= 85;

      const coverLetter = await generateCoverLetter(bestMatch.cv, standardizedJobOffer);
      let contactId = standardizedJobOffer.contact_email ? await getContactIdByEmail(standardizedJobOffer.contact_email) : null;
      let companyId = domain ? await getCompanyIdByDomain(domain) : '';

      if (!companyId && domain && !testing) {
        console.log(`Lege Company ${domain} an...`);
        companyId = await createHubspotCompany({
          domain: domain,
          name: standardizedJobOffer.company || domain.split('.')[0].trim()
        });


        if (!companyId) {
          console.error(`Fehler beim Erstellen eines neuen Unternehmens für die Domain ${domain}.`);
          return;
        }
        console.log(`Neues Unternehmen mit der ID ${contactId} für die Domain ${domain} erstellt.`);
      }
      const consultantMail = `${bestMatch.cv.surname.toLowerCase()}${bestMatch.cv.prename.toLowerCase()[0]}@ruffconsult.de`;
      const consultantID = await getContactIdByEmail(consultantMail);

      const noteId = await createDealNote(jobOfferText);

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

      const consultant_rate = consulant_rates[bestMatch.cv.surname.toLowerCase()] || 0;
      let deal_value = 0;

      if (standardizedJobOffer.duration_days && consultant_rate) {
        deal_value = (standardizedJobOffer.duration_days * 8) * consultant_rate;
      }


      let deal;
      if (contactId) { //Mailadresse vorhanden
        deal = await createHubspotDeal({
          dealname: standardizedJobOffer.title,
          amount: deal_value,
          source: originalJobOffer.source,
          matching_perc: bestMatch.overall_match_percentage,
          closedate: new Date().toISOString(),
          dealstage: "711023570",
          pipeline: "463243228",
        }, contactId, consultantID, companyId, noteId);

      } else { //Keine Mailadresse vorhanden
        deal = await createHubspotDeal({
          dealname: standardizedJobOffer.title,
          amount: deal_value,
          source: originalJobOffer.source,
          matching_perc: bestMatch.overall_match_percentage,
          closedate: new Date().toISOString(),
          dealstage: "773484238",
          pipeline: "463243228",
        }, "", consultantID, "", noteId);
      }

      if (!deal) {
        console.error(`Fehler beim Erstellen des Deals für die Kontakt-ID ${contactId}.`);
      } else {
        console.log(`Deal mit der ID ${deal.id} für die Kontakt-ID ${contactId} erstellt. Deal Stage ist auf "Deal erstellt".`);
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

      if (deal && standardizedJobOffer.contact_email && send) {
        await updateHubspotDealStage(deal.id, "711023577");
        console.log('Bewerbung erfolgreich versendet.');
        console.log(`Dealstage des Deals mit der ID ${deal.id} wird auf "Mail gesendet" angepasst.`);
      } else {
        console.log('Bewerbung wird als Entwurf gespeichert.');
        if (!standardizedJobOffer.contact_email) {
          console.log(`Dealstage des Deals mit der ID ${deal.id} wird auf "Keine Kontaktdaten" angepasst.`);
        }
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

        await processMails(emails);
      } catch (error) {
        console.error("Error fetching emails:", error);
      }
    });

  },
  processMails
};

/**
 * Prozessiert URLs und fügt Ergebnisse zum results Array hinzu.
 */
async function processUrls(urls, results, testing = false) {
  for (const urlObj of urls) {
    const jobOffer = await fetchJobOfferFromURL(urlObj.url);
    const isDuplicate = isDuplicateJobTitle(jobOffer.title);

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

async function processMails(emails, testing = false) {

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

        if (classification.ergebnis === 1) { //Mail enthält mehrere Jobangebote oder ein Link ohne Beschreibung  Freelance.de sollte immer hierrein gehen
          await processUrls(classification.urls, results, testing);
        } else if (classification.ergebnis === 2) { //Mail ist eine Nachricht mit einem Jobangebot
          const cleanSubject = email.subject.replace(/^WG:\s*/i, '').trim();

          const isDuplicate = isDuplicateJobTitle(cleanSubject);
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

/**
 * Prozessiert eine E-Mail ohne URL und fügt Ergebnisse zum results Array hinzu.
 * 
 * @param {object} email - Die E-Mail, die verarbeitet werden soll.
 * @param {array} urls - Die URL-Liste, die mit der E-Mail verknüpft ist.
 * @param {string} cleanSubject - Der bereinigte Betreff der E-Mail.
 * @param {array} results - Das Ergebnis-Array, in das die Resultate gepusht werden.
 * @param {boolean} [testing=false] - Optionaler Parameter für den Testmodus.
 */
async function processEmailWithoutUrl(email, urls = {}, cleanSubject, results, testing = false) {
  const processJobAndPushResult = async (jobOffer) => {
    const result = await processJobOffer(jobOffer.description, jobOffer, testing);
    if (result) {
      results.push(result);
    }
  };

  if (urls.length > 0) {
    for (const urlObj of urls) {
      let jobOffer;

      if (urlObj.url.includes('freelancermap.de')) {
        try {
          jobOffer = await fetchMessageFromFreelancermap(urlObj.url, email.subject, testing);
          if (jobOffer) {
            await processJobAndPushResult(jobOffer);
          } else {
            throw new Error("Freelancermap jobOffer not found");
          }
        } catch (error) {
          console.error("Error scraping message from freelancermap.de:", error);
          jobOffer = { title: cleanSubject, description: email.body, source: "Freelancermap" };
          await processJobAndPushResult(jobOffer);
        }
      } else {
        jobOffer = { title: cleanSubject, description: email.body, source: "Sonstige Jobbörse" };
        await processJobAndPushResult(jobOffer);
      }
    }
  } else {
    const jobOffer = { title: cleanSubject, description: email.body, source: "E-Mail" };
    await processJobAndPushResult(jobOffer);
  }
}



