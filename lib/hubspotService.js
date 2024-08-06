const hubspot = require('@hubspot/api-client');

const hubspotClient = new hubspot.Client({ "accessToken": process.env.HUBSPOT_API_KEY });

const createHubspotDeal = async ({ dealname, amount, closedate, dealstage, pipeline }) => {
  const properties = {
    amount: amount.toString(),
    closedate: closedate,
    dealname: dealname,
    dealstage: dealstage,
    pipeline: pipeline
  };
  const SimplePublicObjectInputForCreate = { associations: [], properties };

  try {
    const apiResponse = await hubspotClient.crm.deals.basicApi.create(SimplePublicObjectInputForCreate);
    console.log(JSON.stringify(apiResponse, null, 2));
  } catch (e) {
    e.message === 'HTTP request failed'
      ? console.error(JSON.stringify(e.response, null, 2))
      : console.error(e);
  }
};

module.exports = { createHubspotDeal };