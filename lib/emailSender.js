const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
const { getAccessToken } = require('./auth');
const { getConsultantPDF } = require('./pdfReceiver');

const createDraftEmailWithAttachment = async (to, subject, htmlContent, pdfBase64, fileName) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  const message = {
    subject: subject,
    body: {
      contentType: 'HTML',
      content: htmlContent
    },
    toRecipients: [
      {
        emailAddress: {
          address: to
        }
      }
    ],
    bccRecipients: [
      {
        emailAddress: {
          address: '144590704@bcc.eu1.hubspot.com'
        }
      }
    ],
    replyTo: [
      {
        emailAddress: {
          address: 'christian.hansmann@ruffconsult.de'
        }
      }
    ],
    attachments: [
      {
        '@odata.type': '#microsoft.graph.fileAttachment',
        name: `${fileName}.pdf`,
        contentType: 'application/pdf',
        contentBytes: pdfBase64
      }
    ]
  };

  // Create a draft message
  const draftResponse = await client.api('/users/02341f0f-e98e-438d-908d-e0edb01a1eba/messages').post(message);
  return draftResponse.id; // Return the message ID of the draft
};

const sendDraftEmail = async (messageId) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  // Send the draft message
  await client.api(`/users/02341f0f-e98e-438d-908d-e0edb01a1eba/messages/${messageId}/send`).post();
  console.log('Email sent successfully');
};

const sendEmailWithCV = async (employeeID, recipientEmail, emailSubject, emailContent) => {
  try {
    // 1. Abrufen des PDFs
    const pdfBase64 = await getConsultantPDF(employeeID);

    // 2. Erstellen des Dateinamens
    const fileName = `Projektprofil_${new Date().toISOString().split('T')[0]}`;

    // 3. Draft mit Anhang erstellen
    const draftId = await createDraftEmailWithAttachment(recipientEmail, emailSubject, emailContent, pdfBase64, fileName);
    if(recipientEmail != 'christian.hansmann@ruffconsult.de'){
    // 4. Versenden der Mail
    await sendDraftEmail(draftId);
    }
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

module.exports = { sendEmailWithCV, createDraftEmailWithAttachment };
