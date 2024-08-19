const axios = require('axios');
const cheerio = require('cheerio');

const fetchJobOfferFromFreelancermap = async (url) => {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    let title = $('h1.h2').text().trim();
    const startDate = $('dt:contains("Start")').next('dd').text().trim();
    let duration = $('dt:contains("Dauer")').next('dd').text().trim();
    const location = $('dt:contains("Einsatzort")').next('dd').text().trim();
    const description = $('div.content').text().trim(); // Extracting full description
    const company = $('dt:contains("Von")').next('dd').find('a.text-link, span[itemprop="name"]').text().trim();
   // const contactEmail = $('a[href^="mailto:"]').attr('href').replace('mailto:', '').trim();
    const projectID = $('dt:contains("Projekt-ID")').next('dd').text().trim();
    const contactPerson = $('dt:contains("Ansprechpartner:")').next('dd').text().trim();

    // Remove unnecessary formatting like newlines from duration
    duration = duration.replace(/\n/g, '').replace(/\s+/g, ' ').trim();
    title = title.replace(/\n/g, '').trim();

    return {
      title,
      start_date: startDate,
      duration,
      location,
      description,
      company,
   //   contact_email: contactEmail,
      project_id: projectID,
      contact_person: contactPerson
    };
  } catch (error) {
    console.error('Error fetching job offer:', error);
    throw new Error('Fehler beim Abrufen des Jobangebots');
  }
};

const fetchJobOfferFromURL = async (url) => {
  if (url.includes('freelancermap.de')) {
    return await fetchJobOfferFromFreelancermap(url);
  }
  // Weitere Jobbörsen können hier hinzugefügt werden
  throw new Error('Unsupported URL');
};

module.exports = {
  fetchJobOfferFromURL
};