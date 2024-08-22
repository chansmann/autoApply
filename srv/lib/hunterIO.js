const axios = require('axios');

// Schritt 1: Domain Ermitteln
const getDomainFromCompanyName = async (companyName) => {
  const apiKey = process.env.HUNTER_IO_API_KEY; // Ersetze dies durch deinen Hunter.io API-Schlüssel
  const url = `https://api.hunter.io/v2/domain-search?company=${encodeURIComponent(companyName)}&api_key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data && response.data.data && response.data.data.domain) {
      return response.data.data.domain;
    } else {
      console.log(`Keine Domain für die Firma ${companyName} gefunden.`);
      return null;
    }
  } catch (error) {
    console.error('Fehler beim Abrufen der Domain:', error);
    return null;
  }
};

// Schritt 2: E-Mail-Adresse Finden
const getEmailFromNameAndDomain = async (firstName, lastName, domain) => {
  const apiKey = process.env.HUNTER_IO_API_KEY; // Ersetze dies durch deinen Hunter.io API-Schlüssel
  const url = `https://api.hunter.io/v2/email-finder?domain=${domain}&first_name=${encodeURIComponent(firstName)}&last_name=${encodeURIComponent(lastName)}&api_key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data && response.data.data && response.data.data.email) {
      return response.data.data.email;
    } else {
      console.log(`Keine E-Mail-Adresse für ${firstName} ${lastName} auf der Domain ${domain} gefunden.`);
      return null;
    }
  } catch (error) {
    console.error('Fehler beim Abrufen der E-Mail-Adresse:', error);
    return null;
  }
};

module.exports = { getDomainFromCompanyName, getEmailFromNameAndDomain }