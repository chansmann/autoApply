const cds = require('@sap/cds');
const { getEmails, standardizeJobOffers } = require('../lib/emailReceiver');
const { sendEmail } = require('../lib/emailSender');

module.exports = cds.service.impl(async function () {
  this.on('receiveEmails', async () => {
    const emails = await getEmails();
    const standardizedEmails = await standardizeJobOffers(emails);
    // Hier können Sie die standardisierten E-Mails weiterverarbeiten
    return standardizedEmails;
  });

  this.on('sendEmail', async (req) => {
    const { to, subject, text } = req.data;
    await sendEmail(to, subject, text);
    return { message: 'Email sent successfully' };
  });
  
});
