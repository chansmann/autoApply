const hubspot = require('@hubspot/api-client');
const hubspotClient = new hubspot.Client({ "accessToken": process.env.HUBSPOT_API_KEY });
const { getConsultantWordDocx } = require('./fileReceiver')
const fs = require('fs'); // Für den Dateizugriff
const path = require('path');

/**
 * Erstellt einen HubSpot Deal und assoziiert ihn mit zwei Kontakten und einer Unternehmens-ID.
 *
 * @param {Object} params - Die Parameter für den Deal.
 * @param {string} params.dealname - Der Name des Deals.
 * @param {string} params.amount - Der Betrag des Deals.
 * @param {string} params.closedate - Das Abschlussdatum des Deals (ISO-Format).
 * @param {string} params.dealstage - Die Phase des Deals in der Pipeline.
 * @param {string} params.pipeline - Die Pipeline-ID.
 * @param {string} contactId - Die ID des Ansprechpartners (erster Kontakt).
 * @param {string} consultantId - Die ID des zugeordneten Consultants (zweiter Kontakt).
 * @param {string} companyId - Die ID des zugeordneten Unternehmens.
 * 
 * @returns {Object} - Die API-Antwort von HubSpot.
 */
const createHubspotDeal = async ({ dealname, amount, source, matching_perc, closedate, dealstage, pipeline}, contactId = "", consultantIds = [], companyId = "", noteId = "") => {
  const properties = {
    amount: amount.toString(),
    closedate: closedate,
    dealname: dealname,
    dealstage: dealstage,
    pipeline: pipeline,
    deal_herkunft: source,
    chatgpt_matchingquote: (matching_perc / 100).toString()
  };

  // Erstellen der Assoziationen
  let SimplePublicObjectInputForCreate = {
    associations: [],
    properties
  };

  // Assoziiere den Ansprechpartner (Contact ID)
  if (contactId) {
    SimplePublicObjectInputForCreate.associations.push({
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
    });
  }
  //Füge alle geeigneten Consultants dem Deal hinzu
  consultantIds.forEach((consultantId=>{
    SimplePublicObjectInputForCreate.associations.push({
      to: {
        id: consultantId,
        type: 'contact'
      },
      types: [
        {
          associationCategory: 'USER_DEFINED',
          associationTypeId: 5 // Benutzerdefinierter Association-Typ "Angebotener Kollege"
        }
      ]
    });
  }));
/*   // Assoziiere den Consultant (Consultant ID)
  if (consultantId) {
    SimplePublicObjectInputForCreate.associations.push({
      to: {
        id: consultantId,
        type: 'contact'
      },
      types: [
        {
          associationCategory: 'USER_DEFINED',
          associationTypeId: 5 // Benutzerdefinierter Association-Typ "Angebotener Kollege"
        }
      ]
    });
  } */

  // Assoziiere das Unternehmen (Company ID)
  if (companyId) {
    SimplePublicObjectInputForCreate.associations.push({
      to: {
        id: companyId,
        type: 'company'
      },
      types: [
        {
          associationCategory: 'USER_DEFINED',
          associationTypeId: 1 // Benutzerdefinierter Association-Typ "Projektvermittler"
        }
      ]
    });
  }

  // Assoziiere das ursprüngliche Jobangebot als Notiz
  if (noteId) {
    SimplePublicObjectInputForCreate.associations.push({
      to: {
        id: noteId,
        type: 'note'
      },
      types: [
        {
          associationCategory: 'HUBSPOT_DEFINED',
          associationTypeId: 213 // 213 ist der Standard-Associations-Typ für Deals und Notes in HubSpot
        }
      ]
    });
  }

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

const updateHubspotDealStage = async (dealId, dealstage) => {
  const properties = {
    dealstage: dealstage
  };

  try {
    const apiResponse = await hubspotClient.crm.deals.basicApi.update(dealId, { properties });
    console.log(`Deal ${dealId} wurde erfolgreich auf die Dealstage ${dealstage} aktualisiert.`);
    return apiResponse;
  } catch (e) {
    e.message === 'HTTP request failed'
      ? console.error(JSON.stringify(e.response, null, 2))
      : console.error(e);
  }
};

/**
 * Erstellt ein Unternehmen (Company) in HubSpot basierend auf der Domain.
 *
 * @param {string} domain - Die Domain des Unternehmens (z.B. 'sap.de').
 * @param {string} companyName - Der Name des Unternehmens.
 * 
 * @returns {string|null} - Die ID des erstellten Unternehmens oder null, wenn ein Fehler auftritt.
 */
const createHubspotCompany = async ({ domain, name }) => {
  const properties = {
    domain: domain,
    name: name
  };

  try {
    const apiResponse = await hubspotClient.crm.companies.basicApi.create({ properties });
    console.log(`Unternehmen ${name} mit der Domain ${domain} wurde erfolgreich erstellt.`);
    return apiResponse.id;
  } catch (error) {
    console.error('Fehler beim Erstellen des Unternehmens:', error);
    return null;
  }
};

/**
 * Ruft die Unternehmens-ID (Company ID) basierend auf einer Domain ab.
 *
 * @param {string} companyDomain - Die Domain des Unternehmens (z.B. "sap.com").
 * 
 * @returns {string|null} - Die Unternehmens-ID oder null, wenn kein Unternehmen gefunden wurde.
 */
const getCompanyIdByDomain = async (companyDomain) => {
  try {
    const searchBody = {
      filterGroups: [
        {
          filters: [
            {
              propertyName: "domain",
              operator: "EQ",
              value: companyDomain
            }
          ]
        }
      ],
      properties: ["domain"]
    };

    const apiResponse = await hubspotClient.crm.companies.searchApi.doSearch(searchBody);

    // Überprüfen, ob Unternehmen gefunden wurden
    if (apiResponse && apiResponse.results && apiResponse.results.length > 0) {
      const companyId = apiResponse.results[0].id;
      console.log(`Unternehmen mit der Domain ${companyDomain} gefunden: ${companyId}`);
      return companyId;
    } else {
      console.log(`Kein Unternehmen mit der Domain ${companyDomain} gefunden.`);
      return null;
    }
  } catch (error) {
    console.error('Fehler beim Abrufen der Unternehmens-ID:', error);
    return null;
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

/**
 * Erstellt eine Notiz für einen Deal und verknüpft diese mit einem spezifischen Deal auf HubSpot.
 *
 * @param {string} dealId - Die ID des Deals, dem die Notiz hinzugefügt werden soll.
 * @param {string} jobOfferText - Der Text des ursprünglichen Jobangebots.
 * @param {boolean} testing - Optional, falls wir den Testmodus verwenden möchten.
 * 
 * @returns {Object|null} - Die NoteId von HubSpot oder null, wenn ein Fehler auftritt.
 */
const createDealNote = async (jobOfferText, testing = false, dealId = "") => {

  if (testing) {
    jobOfferText = 'Testtext des ursprünglichen Jobangebots...';
    dealId = '17228565471';
  }

  try {

    const properties = {
      hs_timestamp: new Date().toISOString(),
      hs_note_body: jobOfferText
    };

    // Erstellen der Assoziationen
    let SimplePublicObjectInputForCreate = {
      associations: [],
      properties
    };

    // Assoziiere das ursprüngliche Jobangebot als Notiz
    if (dealId) {
      SimplePublicObjectInputForCreate.associations.push({
        to: {
          id: dealId,
          type: 'deal'
        },
        types: [
          {
            associationCategory: 'HUBSPOT_DEFINED',
            associationTypeId: 214 // 214 ist der Standard-Associations-Typ für Deals und Notes in HubSpot
          }
        ]
      });
    }

    // API-Aufruf zur Erstellung der Notiz
    const apiResponse = await hubspotClient.crm.objects.notes.basicApi.create(SimplePublicObjectInputForCreate);

    console.log(`Notiz für Deal ${dealId} erfolgreich erstellt.`);
    return apiResponse.id;
  } catch (error) {
    console.error('Fehler beim Erstellen der Notiz:', error);
    return null;
  }
};


/**
 * Funktion zum Hochladen einer Word-Datei (CV) auf HubSpot und Rückgabe der Datei-URL.
 *
 * @param {string} employeeID - Die ID des Mitarbeiters für das CV-Dokument.
 * @returns {string} - Die URL der hochgeladenen Datei.
 */
const uploadConsultantCVToHubSpot = async (employeeID) => {
  try {
    // Abrufen des Word-Dokuments (Base64-kodiert)
    const docxBase64 = await getConsultantWordDocx(employeeID);

    // Temporäre Speicherung der Datei als Buffer, um sie an HubSpot zu senden
    const fileBuffer = Buffer.from(docxBase64, 'base64');
    const filePath = path.join(__dirname, `${employeeID}.docx`);
    fs.writeFileSync(filePath, fileBuffer);

    // Hochladen der Word-Datei (DOCX) zu HubSpot
    const fileResponse = await hubspotClient.files.filesApi.upload(
      {
        data: fs.createReadStream(filePath),  // Datei als Stream senden
        name: `${employeeID}-CV.docx`,
      },
      undefined,                             // Ordner-ID (optional, falls nicht verwendet)
      '/ProjectGPT/',                    // Pfad, in dem die Datei gespeichert werden soll
      `${employeeID}-CV.docx`,               // Dateiname in HubSpot
      undefined,                             // MIME-Typ (optional, falls nicht benötigt)
      JSON.stringify({
        access: 'PUBLIC_INDEXABLE',           // Die Datei soll öffentlich zugänglich sein
        overwrite: true,                     // Keine Dateiüberschreibung
        duplicateValidationStrategy: 'NONE',  // Keine Duplikatsvalidierung
        duplicateValidationScope: 'ENTIRE_PORTAL', // Validierung im gesamten Portal
      })
    );

    // Entfernen der temporären Datei nach dem Hochladen
    fs.unlinkSync(filePath);

    console.log('Datei erfolgreich zu HubSpot hochgeladen:', fileResponse);

    // Rückgabe der Datei-URL
    return fileResponse.url;
  } catch (error) {
    console.error('Fehler beim Hochladen des CVs zu HubSpot:', error);
    throw error;
  }
};






module.exports = { createHubspotDeal, getContactIdByEmail, createHubspotContact, updateHubspotDealStage, createHubspotCompany, getCompanyIdByDomain, createDealNote, uploadConsultantCVToHubSpot };
