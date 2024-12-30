const axios = require('axios');

// Funktion zum Abrufen des OAuth2-Tokens
const getOAuthToken = async () => {
  try {

      const response = await axios.post('https://rcaws.authentication.eu10.hana.ondemand.com/oauth/token', null, {
        params: {
          grant_type: 'client_credentials',
          client_id: process.env.EMP_CLIENT_ID,
          client_secret: process.env.EMP_CLIENT_SECRET
      },
      headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
      }
  });

      return response.data.access_token;
  } catch (error) {
      console.error('Error fetching OAuth token:', error);
      throw new Error('Fehler beim Abrufen des OAuth-Tokens');
  }
};

// Funktion zum Abrufen des PDFs
const getConsultantPDF = async (employeeID) => {
  try {
    const token = await getOAuthToken();

    const oData = {
      employeeID: employeeID,
      anonymous: false,
      ruffanonymous: false,
      employeeanonymous: false
  };

    const response = await axios.post('https://ruff-consult-rcaws-employeeprofile-prod-employeeprofile-srv.cfapps.eu10.hana.ondemand.com/v2/browse/generatePDF', {
      data: JSON.stringify(oData),
    },{
      headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
      }
  });

    // Rückgabe des Base64-kodierten PDFs
    return response.data.d.generatePDF;
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw new Error('Fehler beim Generieren des PDFs');
  }
};

// Funktion zum Abrufen des DOCX (Word-Dokument) 
const getConsultantWordDocx = async (employeeID) => {
  try {
    // OAuth-Token abrufen
    const token = await getOAuthToken();

    // OData Anfrage-Objekt
    const oData = {
      employeeID: employeeID,
      anonymous: false,
      ruffanonymous: false,
      employeeanonymous: false
    };

    // Aufruf des Endpunkts zum Generieren des Word-Dokuments
    const response = await axios.post(
      'https://ruff-consult-rcaws-employeeprofile-prod-employeeprofile-srv.cfapps.eu10.hana.ondemand.com/v2/browse/generateDocx',
      {
        data: JSON.stringify(oData),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Rückgabe des Base64-kodierten DOCX (Word) Dokuments
    return response.data.d.generateDocx;
  } catch (error) {
    console.error("Error generating Word DOCX:", error);
    throw new Error('Fehler beim Generieren des Word-Dokuments');
  }
};




module.exports = { getConsultantPDF, getConsultantWordDocx };
