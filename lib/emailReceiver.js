
const { standardizeJobOffer, rateJobOffer } = require('./openAIService');
const { Client } = require('@microsoft/microsoft-graph-client');
require('isomorphic-fetch');
const { getAccessToken } = require('./auth');


const getEmails = async () => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  const response = await client
    .api('/users/3b1bc22d-aaa6-46e3-ba46-0519feaf1034/messages')
    .header(
      'Prefer'
      ,
      'outlook.body-content-type="text"'
    )
    .filter('isRead eq false')
    .select('subject,from,receivedDateTime,body')
    .top(1)
    .get();


  const emails = response.value.map((message) => ({
    subject: message.subject,
    from: message.from.emailAddress.address,
    receivedDateTime: message.receivedDateTime,
    body: message.body.content,
    id: message.id
  }));

  return emails;
};

const moveEmail = async (id) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  const message = {
    destinationId: 'archive'
  };

  await client
    .api('/users/3b1bc22d-aaa6-46e3-ba46-0519feaf1034/messages/' + id + '/move'
    )
    .post(message);


};


/* const standardizeJobOffers = async (emails) => {
  const standardizedEmails = await Promise.all(
    emails.map(async (email) => {
      console.log(email.body)
      const standardizedText = await standardizeJobOffer(email.body);
      return {
        subject: email.subject,
        standardizedText: standardizedText,
      };
    })
  );

  return standardizedEmails;
}; */

const rateJobOffers = async (emails) => {
  const jobRatings = await Promise.all(
    emails.map(async (email) => {
      const jobRating = await rateJobOffer(email.body);
      return {
        subject: email.subject,
        body: email.body, // Den vollständigen E-Mail-Text hinzufügen
        rating: jobRating,
      };
    })
  );

  return jobRatings;
};



module.exports = { getEmails, rateJobOffers, moveEmail };