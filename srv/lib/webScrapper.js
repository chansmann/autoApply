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

const fetchMessageFromFreelancermap = async (inboxUrl, subject) => {
  const browser = await puppeteer.launch({ headless: true }); // Setze headless auf false für Debugging
  const page = await browser.newPage();

  try {
    // Gehe zur Seite mit dem Inbox-Token
    await page.goto(inboxUrl, { waitUntil: 'networkidle2' });

    // Suchen und Klicken auf die Nachricht mit dem passenden Betreff
    const cleanSubject = subject.replace(/^WG:\s*/i, '').trim();
    await page.evaluate((cleanSubject) => {
      const messageElements = document.querySelectorAll('.subject.table-layout-only a.text-truncate');
      for (let element of messageElements) {
        if (element.textContent.trim() === cleanSubject) {
          element.click();
          break;
        }
      }
    }, cleanSubject);

    // Warten bis die Nachrichtenseite geladen ist
    await page.waitForSelector('#messageView', { visible: true });

    // Extrahiere relevante Informationen
    const messageData = await page.evaluate(() => {
      const contactName = document.querySelector('#messageView .message-contact-data td:contains("Name")')?.nextElementSibling.textContent.trim() || '';
      const contactCompany = document.querySelector('#messageView .message-contact-data td:contains("Firma")')?.nextElementSibling.textContent.trim() || '';
      const messageBody = document.querySelector('#messageView .message-body')?.textContent.trim() || '';
      const projectTitle = document.querySelector('#messageView .message-subject')?.textContent.trim() || '';
      const contactEmail = document.querySelector('#messageView .message-contact-data td:contains("E-Mail")')?.nextElementSibling.textContent.trim() || '';
      const contactPhone = document.querySelector('#messageView .message-contact-data td:contains("Telefon")')?.nextElementSibling.textContent.trim() || '';

      return {
        title: projectTitle,
        description: messageBody,
        company: contactCompany,
        contact_person: contactName,
        contact_email: contactEmail,
        contact_phone: contactPhone,
        start_date: "",
        duration: "",
        location: ""
      };
    });

    await browser.close();
    return messageData;

  } catch (error) {
    console.error('Error fetching message from Freelancermap:', error.message);
    await browser.close();
    throw new Error('Fehler beim Abrufen der Nachricht von Freelancermap');
  }
};

// Neue Funktion zum Abrufen der Nachricht aus dem Freelancermap-Posteingang
const fetchMessageFromFreelancermap2 = async (url, subject) => {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    // Bereinige den Betreff, um das "WG: " Präfix zu entfernen und trimme unnötige Leerzeichen
    let cleanSubject = subject.replace(/^WG:\s*/i, '').trim();
    cleanSubject = cleanSubject.replace(/\s+/g, ' ').replace(/\n/g, '').trim(); // Entferne alle Arten von Leerzeichen und Zeilenumbrüchen

    // Suche das Div-Element, das die Nachricht mit dem spezifischen Betreff enthält, nur in der `table-layout-only` Ansicht
    const messageDiv = $('#inbox-message-container .message').filter((i, el) => {
      let messageSubject = $(el).find('.subject.table-layout-only a.text-truncate').text().trim();
      
      // Entferne doppelte Vorkommen desselben Texts
      messageSubject = messageSubject.split('\n').map(part => part.trim()).join(' ');
      messageSubject = messageSubject.replace(/\s+/g, ' ').trim(); // Entferne alle Arten von Leerzeichen und Zeilenumbrüche

      // Debugging-Ausgabe für Vergleichszwecke
/*       console.log('Gefundener Betreff:', messageSubject); // Ausgabe des gefundenen Betreffs
      console.log('Bereinigter Betreff:', cleanSubject); // Ausgabe des bereinigten Betreffs
      console.log('Übereinstimmung:', messageSubject === cleanSubject); // Überprüfung der Übereinstimmung */

      return messageSubject === cleanSubject;
    });

    if (messageDiv.length === 0) {
      throw new Error('Keine passende Nachricht gefunden.');
    }

    // Hole den Link zur Nachrichtenseite
    const messageUrl = messageDiv.find('.subject.table-layout-only a.text-truncate').attr('href');
    if (!messageUrl) {
      console.log('Kein gültiger Nachrichtenlink gefunden.');
      throw new Error('Kein gültiger Nachrichtenlink gefunden.');
    }

    const messagePage = await axios.get(`https://www.freelancermap.de${messageUrl}`);
    const $$ = cheerio.load(messagePage.data);

   // Kombinierte Methode zur Extraktion von Informationen
   const contactName = $$('#messageView .message-contact-data td:contains("Name")').next().text().trim() ||
   $$('#messageView .name a').text().split('/')[0].trim();

const contactCompany = $$('#messageView .message-contact-data td:contains("Firma")').next().text().trim() ||
      $$('#messageView .name a').text().split('/')[1].trim();

const messageBody = $$('#messageView .message-body').text().trim(); // Text des Jobangebots
const projectTitle = $$('#messageView .message-subject').text().trim(); // Betreff / Titel des Projekts

const contactEmail = $$('#messageView .message-contact-data td:contains("E-Mail")').next().text().trim();


    // Strukturierte Rückgabe der Informationen
    return {
      title: projectTitle,
      start_date: startDate,
      duration,
      location,
      description: messageBody,
      company: contactCompany,
      contact_person: contactName,
      contact_email: contactEmail
    };
  } catch (error) {
    console.error('Error fetching message from Freelancermap:', error);
    throw new Error('Fehler beim Abrufen der Nachricht von Freelancermap');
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
  fetchJobOfferFromURL,
  fetchMessageFromFreelancermap
};