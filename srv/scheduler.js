// srv/scheduler.js
const cron = require("node-cron");
const {
  getEmails,
  rateJobOffers,
  standardizeJobOffer,
} = require("../lib/emailReceiver");
const { createHubspotDeal } = require("../lib/hubspotService");
const { getEmployeeProfiles } = require("./hana-service"); // Import der Funktion zum Abrufen der Mitarbeiterprofile
/* const { compareCVWithJob } = require('../srv/matchService'); */
const axios = require("axios");

module.exports = async () => {
  cron.schedule("* * * * *", async () => {
    console.log("Running the email fetch task every 10 minutes");

    try {
      const response = await axios
        .post(
          "http://localhost:4004/odata/v4/browse/getEmployeeProfiles",
          {},
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
        .then((response) => {
          console.log(response.data);
        });
      console.log(response.data);

      const cvs = await getEmployeeProfiles();

      const emails = await getEmails();

      /*       //Verschieben der Mail ins Archiv
          for (const email of emails) {
            moveEmail(email.id)
          } */

      // Verarbeiten der empfangenen E-Mails
      if (emails.length > 10) {
        console.log(`Fetched ${emails.length} new emails`);
        // Hier können Sie die Logik zur Verarbeitung der E-Mails hinzufügen
        const jobRatings = await rateJobOffers(emails);
        // Hier können Sie die standardisierten E-Mails weiterverarbeiten

        for (const jobRating of jobRatings) {
          const rating = jobRating.rating;
          if (rating.job_match_percentage > 70) {
            const standardizedJobOffer = await standardizeJobOffer(
              jobRating.body
            );

            const cvs = await getConsultantCVs();

            /*            const comparisonResults = await Promise.all(cvs.map(async (cv) => {
                        const comparison = await compareCVWithJob(cv, standardizedJobOffer);
                        return {
                          cv,
                          comparison,
                        };
                      }));
                      // Finden des besten Kandidaten
                      const bestMatch = comparisonResults.reduce((best, current) => {
                        return current.comparison.job_match_percentage > best.comparison.job_match_percentage ? current : best;
                      }); */

            /*            await createHubspotDeal({
                        dealname: jobRating.subject,
                        amount: 0, // Hier können Sie den Betrag dynamisch setzen
                        closedate: new Date().toISOString(),
                        dealstage: "711023570",
                        pipeline: "463243228"
                      }); */

            console.log(`Deal created for job: ${jobRating.subject}`);
          } else {
            console.log(
              `Job ${jobRating.subject} did not meet the threshold with a score of ${rating.job_match_percentage}%`
            );
          }
        }
      } else {
        console.log("No new emails");
      }
    } catch (error) {
      console.error("Error fetching emails:", error);
    }
  });
};
