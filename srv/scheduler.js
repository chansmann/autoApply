// srv/scheduler.js
const cron = require("node-cron");
const {
  getEmails,
  rateJobOffers,
  moveEmail,
} = require("../lib/emailReceiver");
const { standardizeJobOffer, compareCVWithJob, classifyEmail, rateJobOffer } = require("../lib/openAIService");
const { createHubspotDeal } = require("../lib/hubspotService");
const { getEmployeeProfiles } = require("./hana-service"); // Import der Funktion zum Abrufen der Mitarbeiterprofile
const { fetchJobOfferFromURL } = require("../lib/webScrapper");

const processJobOffer = async (jobOfferText, originalJobOffer) =>{
  const result = await rateAndMatchJobOffer(jobOfferText);
  if (result) {
    const { bestMatch, standardizedJobOffer } = result;

    // Überprüfen der Firma und Kontaktinformationen
    standardizedJobOffer.company = standardizedJobOffer.company || originalJobOffer.company || '';
    standardizedJobOffer.contact = standardizedJobOffer.contact || originalJobOffer.contact_person || '';

    console.log('Best Match:', bestMatch);
    
    console.log('Standardized Job Offer:', standardizedJobOffer);

    // Weiterverarbeitung basierend auf dem Matching-Ergebnis
    if (bestMatch.comparison.overall_match_percentage >= 85) {
      // Direkt bewerben
      const coverLetter = await generateCoverLetter(bestMatch.cv, standardizedJobOffer);
      /* 
      await createHubspotDeal({
        dealname: jobRating.subject,
        amount: 0, 
        closedate: new Date().toISOString(),
        dealstage: "711023570",
        pipeline: "463243228"
      }); 
      */
      // moveEmail(email.id); // Verschieben der Mail in Ordner für Beworben
    } else if (bestMatch.comparison.overall_match_percentage >= 70) {
      // Erstmal Anke oder Consultant checken lassen
      // moveEmail(email.id); // Verschieben der Mail in Ordner für in Klärung
    }

    return result;
  } else {
    console.log('No suitable match found.');
  }
  return null;
};

const rateAndMatchJobOffer = async (jobOfferText) => {
  // Hier können Sie die Logik zur Verarbeitung der E-Mails hinzufügen


  const jobRating = await rateJobOffer(jobOfferText);
  // Hier können Sie die standardisierten E-Mails weiterverarbeiten


  if (jobRating.job_match_percentage >= 70) {
    const standardizedJobOffer = await standardizeJobOffer(jobOfferText);

    const cvs = await getEmployeeProfiles();



    const comparisonResults = await Promise.all(cvs.map(async (cv) => {
      const comparison = await compareCVWithJob(cv, standardizedJobOffer);
      return {
        cv,
        comparison,
      };
    }));

    // Finden des besten Kandidaten
    const bestMatch = comparisonResults.reduce((best, current) => {
      return current.comparison.overall_match_percentage > best.comparison.overall_match_percentage ? current : best;
    }, { comparison: { overall_match_percentage: 0 } });
    return { bestMatch, standardizedJobOffer };

  } else {
    console.log(
      `Job ${jobRating.subject} did not meet the threshold with a score of ${rating.job_match_percentage}%`
    );
  }


}

module.exports = async () => {
  cron.schedule("* * * * *", async () => {
    console.log("Running the email fetch task every 10 minutes");

    try {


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
            //moveEmail(email.id) //Verschieben der Mail in Ordner für nicht relevante
            continue;
          }

          let results = []; // Array zum Sammeln der Ergebnisse
          if (classification.ergebnis === 1) {
            // URLs aus der E-Mail extrahieren und verarbeiten

            
            for (const urlObj of classification.urls) {

              const jobOffer = await fetchJobOfferFromURL(urlObj.url); // Funktion zum Abrufen des Jobangebots von der URL
              const result = await processJobOffer(jobOffer.description, jobOffer);
              //const result = await rateAndMatchJobOffer(jobOffer.description);
              if (result) {
                results.push(result); // Ergebnis zum Array hinzufügen
              }
            }


          } else if (classification.ergebnis === 2) {
            // Jobangebot ohne URL verarbeiten
            //const result = await rateAndMatchJobOffer(email.body);
            const result = await processJobOffer(email.body, {});
            if (result) {
              results.push(result);
            }
          }


          if (results.length > 0) {
            // moveEmail(email.id); // Verschieben der Mail ins Archiv
          }

/*           if (result) {
            const { bestMatch, standardizedJobOffer } = result;
            if (standardizedJobOffer.company == "" && jobOffer.company == "") {

            } else if (!standardizedJobOffer.company && jobOffer.company != "") {
              standardizedJobOffer.company = jobOffer.company
            }
            else {
              //Wenn keine Company vorhanden dann soll Vertrieb prüfen?
            }

            if (standardizedJobOffer.contact == "" && jobOffer.contact == "") {

            } else if (!standardizedJobOffer.contact && jobOffer.contact != "") {
              standardizedJobOffer.contact = jobOffer.contact
            }
            else {
              //Wenn kein contact vorhanden dann soll Vertrieb prüfen? 
            }

            console.log('Best Match:', bestMatch);
            console.log('Standardized Job Offer:', standardizedJobOffer);
          } else {
            console.log('No suitable match found.');
          }
          

          if (bestMatch.comparison.overall_match_percentage < 70) {
            continue;
          }

          if (standardizedJobOffer.contact_email == "") {
            // Keine Mailadresse 

            if (standardizedJobOffer.contact == "") {
              // Kein Name vorhanden
            }
          }



          if (bestMatch.comparison.overall_match_percentage > 90) {


            // Direkt bewerben

                        await createHubspotDeal({
            dealname: jobRating.subject,
            amount: 0, // Hier können Sie den Betrag dynamisch setzen
            closedate: new Date().toISOString(),
            dealstage: "711023570",
            pipeline: "463243228"
          }); 

            //console.log(`Deal created for job: ${jobRating.subject}`);

            //moveEmail(email.id) //Verschieben der Mail in Ordner für Beworben


          } else if (bestMatch.comparison.overall_match_percentage >= 70) {
            // Erstmal Anke oder Consultant checken lassen

            //moveEmail(email.id) //Verschieben der Mail in Ordner für in Klärung
          }

          //moveEmail(email.id) //Verschieben der Mail ins Archiv */
        }


      } else {
        console.log("No new emails");
      }
    } catch (error) {
      console.error("Error fetching emails:", error);
    }
  });
};

/*             const response = await axios
              .post(
                "http://localhost:4004/odata/v4/browse/getEmployeeProfiles",
                {},
                {
                  headers: {
                    "Content-Type": "application/json",
                  },
                }
              ); */


/* const jobRatings = await rateJobOffers(emails); */