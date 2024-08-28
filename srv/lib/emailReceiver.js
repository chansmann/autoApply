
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
    .top(10)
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


const markEmailAsRead = async (emailId) => {
  const accessToken = await getAccessToken();

  const client = Client.init({
    authProvider: (done) => {
      done(null, accessToken);
    }
  });

  try {
    await client
      .api(`/users/3b1bc22d-aaa6-46e3-ba46-0519feaf1034/messages/${emailId}`)
      .update({ isRead: true });

    console.log(`Email with ID ${emailId} marked as read.`);
  } catch (error) {
    console.error(`Failed to mark email with ID ${emailId} as read:`, error);
  }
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



module.exports = { getEmails, moveEmail, markEmailAsRead };