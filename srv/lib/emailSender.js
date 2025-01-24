const { Client } = require("@microsoft/microsoft-graph-client");
require("isomorphic-fetch");
const { getAccessToken } = require("./auth");
const { getConsultantPDF, getConsultantWordDocx } = require("./fileReceiver");

const createDraftEmailWithAttachment = async (
  to,
  subject,
  htmlContent,
  pdfBase64,
  docxBase64,
  fileName,
  jobOfferText = "",
  job_match_percentage
) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    },
  });

  // Füge den Jobangebotstext an, wenn er vorhanden ist, und trenne mit drei Leerzeilen
  if (jobOfferText) {
    htmlContent +=
      "<br><br><br>" +
      jobOfferText.replace(/\n/g, "<br>") +
      "<br>Für diese Ausschreibung wurde eine Übereinstimmung ermittelt von: " +
      job_match_percentage +
      "%";
  }

  const message = {
    subject: subject,
    body: {
      contentType: "HTML",
      content: htmlContent,
    },
    from: {
      emailAddress: {
        address: "nina.berger@ruffconsult.de",
      },
    },
    toRecipients: [
      {
        emailAddress: {
          address: to,
        },
      },
    ],
    bccRecipients: [
      {
        emailAddress: {
          address: "144590704@bcc.eu1.hubspot.com",
        },
      },
    ],
    replyTo: [
      {
        emailAddress: {
          address: "nina.berger@ruffconsult.de",
        },
      },
    ],
    attachments: [
      {
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: `${fileName}.pdf`,
        contentType: "application/pdf",
        contentBytes: pdfBase64,
      },
      {
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: `${fileName}.docx`,
        contentType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        contentBytes: docxBase64,
      },
    ],
  };

  // Create a draft message
  const draftResponse = await client
    .api("/users/02341f0f-e98e-438d-908d-e0edb01a1eba/messages")
    .post(message);
  return draftResponse.id; // Return the message ID of the draft
};

const sendDraftEmail = async (messageId) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    },
  });

  // Send the draft message
  await client
    .api(
      `/users/02341f0f-e98e-438d-908d-e0edb01a1eba/messages/${messageId}/send`
    )
    .post();
  console.log("Email sent successfully");
};

const sendEmailWithCV = async (
  employeeID,
  recipientEmail,
  emailSubject,
  emailContent,
  jobOfferText,
  send,
  job_match_percentage
) => {
  const test_mode = false; //Wenn Test mode true ist werden die Mails nicht automatisch versendet sondern als Entwurf gespeichert
  if (!test_mode && send) {
    jobOfferText = "";
  }

  try {
    // 1. Abrufen des PDFs
    let pdfBase64 = await getConsultantPDF(employeeID);
    let docxBase64 = await getConsultantWordDocx(employeeID);

    // 2. Erstellen des Dateinamens
    const fileName = `Projektprofil_${new Date().toISOString().split("T")[0]}`;
    return;
    // 3. Draft mit Anhang erstellen
    const draftId = await createDraftEmailWithAttachment(
      recipientEmail,
      emailSubject,
      emailContent,
      pdfBase64,
      docxBase64,
      fileName,
      jobOfferText,
      job_match_percentage
    );

    pdfBase64 = null;
    docxBase64 = null;

    if (recipientEmail != "nina.berger@ruffconsult.de") {
      // 4. Versenden der Mail
      if (!test_mode && send) {
        await sendDraftEmail(draftId);
      }
    }
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

module.exports = { sendEmailWithCV, createDraftEmailWithAttachment };
