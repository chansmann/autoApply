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

// Liste zur Speicherung der Jobtitel
let recentJobTitles = [];

/**
 * Überprüft, ob ein Jobtitel bereits in der Liste der kürzlich verarbeiteten Titel vorhanden ist.
 * Fügt neue Titel hinzu und entfernt den ältesten Eintrag, wenn die Liste mehr als 20 Titel enthält.
 *
 * @param {string} title - Der Titel des Jobangebots.
 * @returns {boolean} - True, wenn der Titel bereits vorhanden ist; ansonsten False.
 */
const isDuplicateJobTitle = (title) => {
  if (recentJobTitles.includes(title)) {
    return true;
  }

  // Füge den neuen Titel zur Liste hinzu
  recentJobTitles.push(title);

  // Entferne den ältesten Titel, wenn die Liste mehr als 20 Einträge hat
  if (recentJobTitles.length > 20) {
    recentJobTitles.shift();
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
const processJobOffer = async (jobOfferText, originalJobOffer) => {

  /*   if (originalJobOffer != {}) {
      // Prüfen, ob der Jobtitel bereits verarbeitet wurde
      if (isDuplicateJobTitle(originalJobOffer.title)) {
        console.log(`Jobtitel "${originalJobOffer.title}" wurde bereits verarbeitet. Überspringe diesen Job.`);
        return null;
      }
    } */

  // Bewertet das Jobangebot und gleicht es mit Kandidatenprofilen ab
  const result = await rateAndMatchJobOffer(jobOfferText);



  // Wenn ein passendes Ergebnis gefunden wurde
  if (result) {
    const { bestMatch, standardizedJobOffer } = result;

    // Überprüft und setzt die Firma und Kontaktinformationen im standardisierten Jobangebot,
    // falls diese nicht bereits vorhanden sind.
    standardizedJobOffer.company = standardizedJobOffer.company || originalJobOffer.company || '';
    standardizedJobOffer.contact = standardizedJobOffer.contact || originalJobOffer.contact_person || '';
    standardizedJobOffer.duration = standardizedJobOffer.duration || originalJobOffer.duration || '';
    standardizedJobOffer.start_date = standardizedJobOffer.start_date || originalJobOffer.start_date || '';
    standardizedJobOffer.title = originalJobOffer.title || standardizedJobOffer.title || '';



    // Hunter.io Integration, wenn keine E-Mail vorhanden ist, aber Firma und Kontaktperson bekannt sind
    if (!standardizedJobOffer.contact_email && standardizedJobOffer.company && standardizedJobOffer.contact) {
      console.log('E-Mail-Adresse fehlt. Versuche, diese über Hunter.io zu ermitteln...');

      // Domain und Mailadresse ermitteln
      const domain = await getDomainFromCompanyName(standardizedJobOffer.company);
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
    if (bestMatch.comparison.overall_match_percentage >= 75) {
      let send = false;
      if (bestMatch.comparison.overall_match_percentage >= 85) {
        send = true;
      }
      const coverLetter = await generateCoverLetter(bestMatch.cv, standardizedJobOffer);

      let contactId;
      if (standardizedJobOffer.contact_email) {
        contactId = await getContactIdByEmail(standardizedJobOffer.contact_email);
      }

      if (!contactId && standardizedJobOffer.contact_email) {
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
      } else if (!contactId && !standardizedJobOffer.contact_email) {
        send = false;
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
      }
      else {
        console.log('Keine Kontakt Mail vorhanden. Bewerbung wird als Entwurf gespeichert.');
      }
      // Setze die Variablen auf null, um Speicher freizugeben
      contactId = null;
      deal = null;
      coverLetter = null;
    }

    // Setze die Variablen auf null, um Speicher freizugeben
    bestMatch = null;
    standardizedJobOffer = null;
    result = null;

    return result;
  } else {
    console.log('No suitable match found.');
  }
  // Setze Variablen auf null, wenn kein passendes Ergebnis gefunden wurde
  jobOfferText = null;
  originalJobOffer = null;

  return null;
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
  // Bewertet das Jobangebot und ermittelt einen Übereinstimmungsprozentsatz
  const jobRating = await rateJobOffer(jobOfferText);

  console.log(`Job score is ${jobRating.job_match_percentage}%`)

  // Überprüft, ob das Jobangebot die Mindestanforderungen erfüllt (mindestens 70% Übereinstimmung)
  if (jobRating.job_match_percentage >= 70) {
    // Standardisiert das Jobangebot für den weiteren Abgleich
    console.log(`Standardize Job offer...`);
    const standardizedJobOffer = await standardizeJobOffer(jobOfferText);


    // Ruft die Profile der Mitarbeiter ab, um sie mit dem Jobangebot zu vergleichen
    console.log(`Get CVs from db...`);
    const cvs = await getEmployeeProfiles();

    // Vergleicht das standardisierte Jobangebot mit jedem Mitarbeiterprofil und sammelt die Ergebnisse
    console.log(`Compare CVs with Job offer...`);
    const comparisonResults = await Promise.all(cvs.map(async (cv) => {
      const comparison = await compareCVWithJob(cv, standardizedJobOffer);
      return {
        cv,
        comparison,
      };
    }));

    // Ermittelt das beste Matching-Ergebnis (den Kandidaten mit der höchsten Übereinstimmung)
    console.log(`Calculate best match...`);
    const bestMatch = comparisonResults.reduce((best, current) => {
      return current.comparison.overall_match_percentage > best.comparison.overall_match_percentage ? current : best;
    }, { comparison: { overall_match_percentage: 0 } });

    // Setze Variablen auf null, um Speicher freizugeben
    jobRating = null;
    cvs = null;
    comparisonResults = null;

    // Gibt das beste Matching-Ergebnis und das standardisierte Jobangebot zurück
    return { bestMatch, standardizedJobOffer };

  } else {
    // Gibt eine Meldung aus, wenn das Jobangebot die Mindestanforderungen nicht erfüllt
    console.log(
      `Job did not meet the threshold with a score of ${jobRating.job_match_percentage}%`
    );
  }

  // Setze Variablen auf null, um Speicher freizugeben
  jobRating = null;

  return null; // Gibt null zurück, wenn das Jobangebot die Bewertungsanforderungen nicht erfüllt
};


module.exports = async () => {
  cron.schedule("*/10 * * * *", async () => {
    console.log("Running the email fetch task every 10 minutes");

    try {

      /* const coverLetterTest = {
        "cover_letter": "<html>\n<head>\n<style>\nbody {font-family: Arial, sans-serif;}\n</style>\n</head>\n<body>\n<p>Hallo Herr Schmidt,</p>\n<p>ich stelle Ihnen für die Ausschreibung \"SAP CO Senior Consultant\" Herrn Christian Hansmann vor. Er ist ein erfahrener Consulting Software Engineer mit umfangreicher Expertise im Backend-Bereich, insbesondere mit SAP CO und ABAP.</p>\n<p>Er hat in den letzten Jahren in verschiedenen Projekten erfolgreich innovative Lösungen im Bereich SAP CO und ABAP entwickelt. Hier einige seiner wichtigsten Erfahrungen:</p>\n<ul>\n<li><strong>HYDRO Systems KG:</strong> SAP Betreuung der Finanzbuchhaltung und des Controllings. Hier hat er das Customizing und die Abstimmung mit dem Fachbereich übernommen.</li>\n<li><strong>HAURATON GmbH & Co. KG:</strong> SAP Transaktionentwicklung in ABAP zur Preisverfolgung der Vertriebsangebote. Christian war verantwortlich für die ABAP Softwareentwicklung und die Abstimmung mit dem Fachbereich.</li>\n<li><strong>ProMinent GmbH:</strong> Entwicklung einer Transaktion zum Planen von Fertigungsaufträgen. In diesem Projekt hat er die ABAP Softwareentwicklung übernommen.</li>\n</ul>\n<p>Darüber hinaus hat Herr Hansmann ein starkes Interesse an neuen Technologien und freut sich darauf, diese in seinen Projekten zu integrieren. Sein innovativer Ansatz und seine Bereitschaft, über den Standard hinauszugehen, spiegeln sich in Projekten wie der Entwicklung einer Systemanalyseanwendung für SAP Systeme und dem Einsatz von KI-basierten Chatbots im Design Thinking wider.</p>\n<p>Zusammengefasst erfüllt er die Anforderungen Ihrer Stellenausschreibung wie folgt:</p>\n<ul>\n<li><strong>Erfahrung mit Kostenstellen, Ergebnisrechnung & Produktionskostenerstellung:</strong> Er hat umfangreiche Erfahrung in der Betreuung und Entwicklung von SAP CO Modulen, insbesondere in der Finanzbuchhaltung und im Controlling bei HYDRO Systems KG.</li>\n<li><strong>Customizing vom SAP CO Modul in S/4HANA:</strong> Er hat das Customizing von SAP CO Modulen in mehreren Projekten erfolgreich durchgeführt, wie z.B. bei HYDRO Systems KG.</li>\n<li><strong>Fiori Entwicklung & Customizing (Nice to have):</strong> Er hat Erfahrung in der Entwicklung und Konzeption von Anwendungen in SAP Fiori, wie z.B. bei der Entwicklung einer Anwendung zur Pflege von Mitarbeiterprofilen zur Projektakquise.</li>\n<li><strong>Erfahrung in Chemie / Produktion oder produzierendes Chemieunternehmen:</strong> Er hat Erfahrung im produzierenden Bereich, insbesondere im Maschinenbau und Ingenieurwesen, wie z.B. bei HYDRO Systems KG und ProMinent GmbH.</li>\n<li><strong>Verständnis für Kostenflüsse in Produktionsunternehmen:</strong> Seine Projekte im Bereich Finanzbuchhaltung und Controlling haben ihm ein tiefes Verständnis für Kostenflüsse in Produktionsunternehmen vermittelt.</li>\n</ul>\n<p>Für ein Interview kann er kurzfristig zur Verfügung stehen, seine Verfügbarkeit ist ab dem 01.09.2024, liegt bei 60-80%. Für Rückfragen zu Skills und Stundensatz stehe ich Ihnen gerne zur Verfügung. Ich hoffe Ihnen sagt das Profil zu.</p>\n<p>Viele Grüße<br>Anke Trindler</p>\n</body>\n</html>"
      }
   
      await sendEmailWithCV(
        'ab50b313-238b-41d5-b2f3-cf481e2bef90',
        'christian@d-hansmann.de',
        'Test Subject with Attachment',
        coverLetterTest.cover_letter
      ); */

      const emails = await getEmails();

      // Verarbeiten der empfangenen E-Mails
      if (emails.length > 0) {
        console.log(`Fetched ${emails.length} new emails`);

        //let jobDescription;
        // Hier können Sie die Logik zur Verarbeitung der E-Mails hinzufügen
        for (const email of emails) {

          const classification = await classifyEmail(email.body);

          // Überprüfen der Klassifizierung
          if (classification.ergebnis === 3) {
            // Keine Jobausschreibung, zur nächsten E-Mail übergehen
            await markEmailAsRead(email.id);
            moveEmail(email.id) //Verschieben der Mail in Ordner für nicht relevante
            continue;
          }

          let results = []; // Array zum Sammeln der Ergebnisse
          if (classification.ergebnis === 1) {
            // URLs aus der E-Mail extrahieren und verarbeiten


            for (const urlObj of classification.urls) {

              const jobOffer = await fetchJobOfferFromURL(urlObj.url); // Funktion zum Abrufen des Jobangebots von der URL
              // Prüfen, ob der Jobtitel bereits verarbeitet wurde
              if (isDuplicateJobTitle(jobOffer.title)) {
                console.log(`Jobtitel "${jobOffer.title}" wurde bereits verarbeitet. Überspringe diesen Job.`);
                continue;
              }
              const result = await processJobOffer(jobOffer.description, jobOffer);
              //const result = await rateAndMatchJobOffer(jobOffer.description);
              if (result) {
                results.push(result); // Ergebnis zum Array hinzufügen
              }
              // Setze Variablen auf null, um Speicher freizugeben
              jobOffer = null;
            }


          } else if (classification.ergebnis === 2) {
            let cleanSubject = email.subject.replace(/^WG:\s*/i, '').trim();
            if (isDuplicateJobTitle(cleanSubject)) {
              console.log(`Jobtitel "${cleanSubject}" wurde bereits verarbeitet. Überspringe diesen Job.`);
              await markEmailAsRead(email.id);
              moveEmail(email.id); // Verschieben der Mail ins Archiv
              continue;
            }
            // Jobangebot ohne URL verarbeiten
            for (const urlObj of classification.urls) {
              if (urlObj.url.includes('freelancermap.de')) {
                // Hier den Link zum Posteingang und den Betreff der E-Mail verwenden
                let successfullyProcessed = false; // Variable, um den Erfolg der Verarbeitung zu verfolgen

                try {
                  const jobOffer = await fetchMessageFromFreelancermap(urlObj.url, email.subject);
                  const result = await processJobOffer(jobOffer.description, jobOffer);
                  if (result) {
                    results.push(result);
                    successfullyProcessed = true; // Setze die Variable auf true, wenn erfolgreich
                  }
                  // Setze Variablen auf null, um Speicher freizugeben
                  jobOffer = null;
                } catch (error) {
                  console.error("Error scraping message from freelancermap.de:", error);
                }

                // Führe den Fallback nur aus, wenn die ursprüngliche Verarbeitung nicht erfolgreich war
                if (!successfullyProcessed) {
                  const jobOffer = {
                    title: cleanSubject,
                    description: email.body,
                  };
                  const result = await processJobOffer(jobOffer.description, jobOffer);
                  if (result) {
                    results.push(result);
                  }
                  // Setze Variablen auf null, um Speicher freizugeben
                  jobOffer = null;
                }
              }
              else {

                const jobOffer = {
                  title: cleanSubject,
                  description: email.body,
                };
                const result = await processJobOffer(jobOffer.description, jobOffer);
                if (result) {
                  results.push(result);
                }
                // Setze Variablen auf null, um Speicher freizugeben
                jobOffer = null;
              }
            }
          }

          if (results.length = 0) {
            console.log("Mail's jobs couldn't meet the threshold or are not relevant.")
          }
          await markEmailAsRead(email.id);
          moveEmail(email.id); // Verschieben der Mail ins Archiv
          // Setze Variablen auf null, um Speicher freizugeben
          results = null;
        }


      } else {
        console.log("No new emails");
      }
    } catch (error) {
      console.error("Error fetching emails:", error);
    }
  });
};
