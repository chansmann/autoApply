// lib/emailSender.js
const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
const { getAccessToken } = require('./auth');

const sendEmail = async (to, subject, text) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  const email = {
    message: {
      subject: subject,
      body: {
        contentType: 'Text',
        content: text
      },
      toRecipients: [
        {
          emailAddress: {
            address: to
          }
        }
      ]
    }
  };

  await client.api('/me/sendMail').post({ message: email.message });

  console.log('Email sent successfully');
};

module.exports = { sendEmail };
