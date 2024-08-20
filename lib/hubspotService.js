/* const hubspot = require('@hubspot/api-client');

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

module.exports = { createHubspotDeal }; */

const hubspot = require('@hubspot/api-client');

const hubspotClient = new hubspot.Client({ "accessToken": process.env.HUBSPOT_API_KEY });

/**
 * Erstellt einen HubSpot Deal und assoziiert ihn mit einem Kontakt.
 *
 * @param {Object} params - Die Parameter für den Deal.
 * @param {string} params.dealname - Der Name des Deals.
 * @param {string} params.amount - Der Betrag des Deals.
 * @param {string} params.closedate - Das Abschlussdatum des Deals (ISO-Format).
 * @param {string} params.dealstage - Die Phase des Deals in der Pipeline.
 * @param {string} params.pipeline - Die Pipeline-ID.
 * @param {string} contactId - Die ID des Kontakts, mit dem der Deal assoziiert werden soll.
 * 
 * @returns {Object} - Die API-Antwort von HubSpot.
 */
const createHubspotDeal = async ({ dealname, amount, closedate, dealstage, pipeline }, contactId) => {
  const properties = {
    amount: amount.toString(),
    closedate: closedate,
    dealname: dealname,
    dealstage: dealstage,
    pipeline: pipeline
  };

  // Die Kontakt-ID als Assoziation hinzufügen
  const SimplePublicObjectInputForCreate = {
    associations: [
      {
        to: {
          id: contactId,
          type: 'contact'
        },
        types: [
          {
            associationCategory: 'HUBSPOT_DEFINED',
            associationTypeId: 3 // 3 ist der Standard-Associations-Typ für Deals und Kontakte in HubSpot
          }
        ]
      }
    ],
    properties
  };

  try {
    const apiResponse = await hubspotClient.crm.deals.basicApi.create(SimplePublicObjectInputForCreate);
    console.log(JSON.stringify(apiResponse, null, 2));
    return apiResponse;
  } catch (e) {
    if (e.message === 'HTTP request failed') {
      console.error(JSON.stringify(e.response, null, 2));
    } else {
      console.error(e);
    }
  }
};

/**
 * Findet die Kontakt-ID basierend auf einer gegebenen E-Mail-Adresse.
 *
 * @param {string} email - Die E-Mail-Adresse des Kontakts.
 * 
 * @returns {string|null} - Die Kontakt-ID oder null, wenn kein Kontakt gefunden wurde.
 */
const getContactIdByEmail = async (email) => {
  try {
    const searchBody = {
      filterGroups: [
        {
          filters: [
            {
              propertyName: "email",
              operator: "EQ",
              value: email
            }
          ]
        }
      ],
      properties: ["email"]
    };

    const apiResponse = await hubspotClient.crm.contacts.searchApi.doSearch(searchBody);
    
    // Überprüfen, ob Kontakte gefunden wurden
    if (apiResponse && apiResponse.results && apiResponse.results.length > 0) {
      const contactId = apiResponse.results[0].id;
      return contactId;
    } else {
      console.log(`Kein Kontakt mit der E-Mail-Adresse ${email} gefunden.`);
      return null;
    }
  } catch (error) {
    console.error('Fehler beim Abrufen der Kontakt-ID:', error);
    return null;
  }
};

const createHubspotContact = async ({ email, firstName, lastName }) => {
  const properties = {
    email: email,
    firstname: firstName,
    lastname: lastName
  };

  try {
    const apiResponse = await hubspotClient.crm.contacts.basicApi.create({ properties });
    return apiResponse.id;
  } catch (error) {
    console.error('Fehler beim Erstellen des Kontakts:', error);
    return null;
  }
};

module.exports = { createHubspotDeal, getContactIdByEmail, createHubspotContact };
