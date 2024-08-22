const axios = require('axios');
const cheerio = require('cheerio');
const puppeteer = require('puppeteer');

const fetchJobOfferFromFreelancermap = async (url) => {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    let title = $('h1.h2').text().trim();
    const startDate = $('dt:contains("Start")').next('dd').text().trim();
    let duration = $('dt:contains("Dauer")').next('dd').text().trim();

    let location = $('dt:contains("Einsatzort")').next('dd').text().trim();
    if (!location) {
      location = $('dt:contains("Einsatzart")').next('dd').text().trim();
    }

    const description = $('div.content').text().trim(); // Extracting full description
    // Zuerst versuchen, den Text von 'a.text-link' zu extrahieren

    let company = $('dt:contains("Von")').next('dd').find('a.text-link').text().trim();
    // Wenn kein Text in 'a.text-link' gefunden wurde, versuche, den Text von 'span[itemprop="name"]' zu extrahieren
    if (!company) {
      company = $('dt:contains("Von")').next('dd').find('span[itemprop="name"]').text().trim();
    }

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

const fetchJobOfferFromFreelanceDe = async (jobUrl, username, password) => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // 1. Navigate to login page
  await page.goto('https://www.freelance.de/login', { waitUntil: 'networkidle2' });

  // 2. Fill in the login form
  await page.type('input[name="email"]', username);
  await page.type('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // 3. Wait for navigation to the next page after login
  await page.waitForNavigation();

  // 4. Navigate to the job page
  await page.goto(jobUrl, { waitUntil: 'networkidle2' });

  // 5. Scrape the data
  const jobOffer = await page.evaluate(() => {
    const title = document.querySelector('h1').innerText.trim();
    const description = document.querySelector('div.job-description').innerText.trim();
    const contactPerson = document.querySelector('dt:contains("Ansprechpartner") + dd').innerText.trim();
    const company = document.querySelector('dt:contains("Von") + dd').innerText.trim();

    return {
      title,
      description,
      contact_person: contactPerson,
      company,
    };
  });

  await browser.close();
  return jobOffer;
};

const fetchJobOfferFromURL = async (url) => {
  if (url.includes('freelancermap.de')) {
    return await fetchJobOfferFromFreelancermap(url);
  }
  else if (url.includes('freelance.de')) {
    return await fetchJobOfferFromFreelanceDe(url);
  }
  // Weitere Jobbörsen können hier hinzugefügt werden
  throw new Error('Unsupported URL');
};

module.exports = {
  fetchJobOfferFromURL
};