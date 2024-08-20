const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
const { getAccessToken } = require('./auth');

const createDraftEmail = async (to, subject, htmlContent) => {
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
    bccRecipients:[
      {
        emailAddress: {
          address: '144590704@bcc.eu1.hubspot.com'
        }
      }
    ],
    replyTo:[
      {
        emailAddress: {
          address: 'christian.hansmann@ruffconsult.de'
        }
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

const sendEmail = async (to, subject, htmlContent) => {
  try {
    const draftId = await createDraftEmail(to, subject, htmlContent);
    await sendDraftEmail(draftId);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

module.exports = { sendEmail };
