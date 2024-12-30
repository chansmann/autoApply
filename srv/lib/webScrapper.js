const axios = require('axios');
const cheerio = require('cheerio');

let freelanceSSO = {
  cookie: undefined,
  cookieValidTill: undefined
}

let freelancerMapSSO = {
  cookie: undefined,
  cookieValidTill: undefined
}

const fetchJobOfferFromFreelancermap = async (url) => {
  try {

    const cookie = await getFreelancerMapDeSSOCookie()
    const messagePage = await axios.request({
      url: url,
      withCredentials: true,
      headers: {
        "Cookie": cookie,
      }
    });


    const $ = cheerio.load(messagePage.data);

    let title = $('h1.h2').text().trim();
    const startDate = $('dt:contains("Start")').next('dd').text().trim();
    let duration = $('dt:contains("Dauer")').next('dd').text().trim();

    let location = $('dt:contains("Einsatzort")').next('dd').text().trim();
    if (!location) {
      location = $('dt:contains("Einsatzart")').next('dd').text().trim();
    }

    const description = $('div.content').text().trim(); // Extracting full description
    // Zuerst versuchen, den Text von 'a.text-link' zu extrahieren

    // const contactEmail = $('a[href^="mailto:"]').attr('href').replace('mailto:', '').trim();
    const projectID = $('dt:contains("Projekt-ID")').next('dd').text().trim();
    const contactPerson = $('dt:contains("Ansprechpartner:")').next('dd').text().trim();

    let company = $('dt:contains("Von")').next('dd').find('a.text-link').text().trim();
    // Wenn kein Text in 'a.text-link' gefunden wurde, versuche, den Text von 'span[itemprop="name"]' zu extrahieren
    if (!company) {
      company = $('dt:contains("Von")').next('dd').find('span[itemprop="name"]').text().trim();
    }

    let companyURL = $('dt:contains("Von")').next('dd').find('a.text-link').attr('href');
    // Wenn kein Link gefunden wurde, setze companyURL auf eine leere Zeichenfolge
    if (!companyURL) {
      companyURL = '';
    }

    // Optional: Falls die URL relativ ist, kannst du sie in eine absolute URL umwandeln (falls nötig)
    if (companyURL && !companyURL.startsWith('http')) {
      companyURL = new URL(companyURL, 'https://www.freelancermap.de').href;  // Ersetze die Basis-URL durch die richtige Domain
    }

    let email;
    // Aufruf der Funktion zum Abrufen der E-Mail-Adresse
    if (companyURL) {
      fetchEmailFromCompanyURL(companyURL)
        .then(email => {
          if (email) {
            // Hier kannst du die E-Mail-Adresse weiter verarbeiten
            console.log('Extrahierte E-Mail-Adresse:', email);
          }
        })
        .catch(error => {
          console.error('Fehler beim Extrahieren der E-Mail-Adresse:', error);
        });
    }

    const contactEmail = email || '';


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
      contact_email: contactEmail,
      project_id: projectID,
      contact_person: contactPerson,
      source: "Freelancermap"
    };
  } catch (error) {
    console.error('Error fetching job offer:', error);
    throw new Error('Fehler beim Abrufen des Jobangebots');
  }
};

const getFreelancerMapDeSSOCookie = async (url) => {

  const heute = new Date();
  const validTill = freelancerMapSSO.cookieValidTill;

  if (validTill && heute < validTill) {
    return freelancerMapSSO.cookie;
  }

  const FormData = require('form-data');

  let data = new FormData();
  data.append('login', process.env.FREELANCERMAPDEUSER);
  data.append('password', process.env.FREELANCERMAPDEPASS);
  data.append('_remember_me', "1");

  const response = await axios.request({
    method: 'post',
    withCredentials: true,
    url: "https://www.freelancermap.de/login",
    maxRedirects: 0,
    validateStatus: (status) => {
      return status >= 200 && status < 400; // Akzeptiere Statuscode 302 als gültigen Statuscode
    },
    headers: {
      ...data.getHeaders(),
      'Content-Length': data.getLengthSync(),
      'Cache-Control': 'no-cache',
      'Host': 'www.freelancermap.de'
    },
    data: data
  });
  const cookie1 = response.headers["set-cookie"][0].split(';')[0]
  const cookie2 = response.headers["set-cookie"][1].split(';')[0]

  freelancerMapSSO.cookieValidTill = new Date(new Date().getTime() + 6 * 24 * 60 * 60 * 1000);
  freelancerMapSSO.cookie = cookie1 + ";" + cookie2
  return cookie1 + ";" + cookie2
}

// Neue Funktion zum Abrufen der Nachricht aus dem Freelancermap-Posteingang
const fetchMessageFromFreelancermap = async (url, subject, testing = false) => {

  if (testing) {
    return {
      title: subject,
      start_date: '',
      duration: '',
      location: '',
      description: "\r\n________________________________\r\nVon: noreply@freelancermap.de <noreply@freelancermap.de>\r\nGesendet: Mittwoch, 4. September 2024 14:12:58 (UTC+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna\r\nAn: Anke Trindler <anke.trindler@ruffconsult.de>\r\nBetreff: SAP EWM Konfigurator (m/w/d)\r\n\r\n[Freelancermap - Find Experts and Projects]\r\nSehr geehrter Herr Hansmann,\r\n\r\nin Ihrem Postfach ist eine neue Nachricht eingetroffen.\r\n\r\nInhalt der Nachricht:\r\n________________________________\r\n\r\nSAP EWM Konfigurator (m/w/d):\r\n\r\nSehr geehrter Herr Hansmann\r\n\r\nfür unseren Kunden sind wir aktuell auf der Suche nach einem SAP EWM Konfigurator (m/w/d)\r\n\r\nAufgaben:\r\n• Zeitnahe Behebung von Fehlern, die bei der Nutzung der SAP EWM und MFS-Komponente auftreten und die Einschränkungen der Nutzung der Systeme zur Folge haben\r\n• Konzeption und Bereitstellung/Entwicklung angepasster Funktionalitäten zur Verbesserung der Arbeitsabläufe und Prozesse in der SAP EWM und MFS-Komponente\r\n• Lösungsorientierte Beratung der Auftraggeber zu Umsetzung von fachlichen Anforderungen an die Lagerverwaltung bzw. automatische Lagersteuerung\r\n• Qualitätssicherung der Implementierungen und Unterstützung des Auftraggebers bei Abnahmetests\r\n\r\nAnforderungen:\r\n• Erfahrung bei der Konfiguration (Customizing) von SAP EWM Systemen\r\n• Erfahrung bei der Beratung und Konzeption zur Umsetzung komplexer Anforderungen in SAP EWM Systemen\r\n• Erfahrung bei der Konzeption und Umsetzung von Lösungen zur Anbindung automatischer Lagertechnik an das SAP EWM System (MFS)\r\n• Erfahrung bei der Anbindung und Konfiguration von Simulationskomponenten der automatischen Lagertechnik (z.B. TeleSim)\r\n\r\nAnforderungen – should + nice to have:\r\n• Methodenkompetenz, Modellierung, Vorgehensmodelle: Nachgewiesene Erfahrung mit agilen Methoden wie SCRUM, SaFe, etc (z.B. durch Zertifikat)\r\n• Hohe Methodenkompetenz bei der Beratung von Auftraggebern zu Lösungsmöglichkeiten und dessen Konzeption: Nachweis über Beispiele bei Projekteinsätzen.\r\n• Erfahrung bei der Konfiguration der EWM MFS Middleware SAP PlantConnectivity\r\n\r\n\r\nStart: 01.11.2024\r\nLaufzeit: 31.12.2025\r\nAuslastung: 50 PT\r\nOrt: remote\r\n________________________________\r\n\r\nAntworten<https://www.freelancermap.de/app/pobox/reply/x7X3FtnvpW7d3TpRM1NeVqDlEz4Qh+BkaK5PDJuyBdLaQW24DmCWu5O4/s6YSA27:83/Mf6sKt/19IYQKRL/5HA==>       Zum Posteingang<https://www.freelancermap.de/posteingang.html?utm_source=Systemmail&utm_medium=E-Mail&utm_campaign=30&context=pobox&token=OHushk18xbS5eTFdl8Bzjt0V2zVvLxw9gLHpgir0>\r\n\r\nHinweis: Der Button “Zum Posteingang” beinhaltet einen sogenannten Token, mit dem Sie sich innerhalb von 24 Stunden einmalig direkt auf dem Portal einloggen, um Ihre Mails schnell zu bearbeiten. Bitte leiten Sie daher diese Mail nicht weiter.\r\n\r\nWenn Sie keine Benachrichtigungen mehr erhalten möchten, klicken Sie bitte hier:\r\n[https://freelancermap.de/images/profil_elemente/externerlink.png] Einstellungen<https://www.freelancermap.de/dashboard/einstellungen?utm_source=Systemmail&utm_medium=E-Mail&utm_campaign=30>\r\nMit freundlichen Grüßen\r\nfreelancermap Service\r\n[Facebook link]<https://www.facebook.com/freelancermap> [Twitter link] <https://twitter.com/freelancermap>\r\n\r\nfreelancermap GmbH\r\nPretzfelder Straße 7 - 11\r\n90425 Nürnberg\r\n\r\nTel: +49 911 966 430 66\r\nMail: support@freelancermap.de<mailto:support@freelancermap.de>\r\n\r\nWeb:\r\n[Germany]       freelancermap.de<https://www.freelancermap.de> | freelancermap.at<https://www.freelancermap.at> | freelancermap.ch<https://www.freelancermap.ch>\r\n[https://www.freelancermap.de/images/mail/flag_uk.jpg]  freelancermap.com<https://www.freelancermap.com>\r\n",
      company: 'Beispielladen',
      contact_person: 'Max Mustermann',
      contact_email: 'max.mustermann@beispielladen.de',
      source: "Freelancermap"
    };
  }
  else {
    try {
      //const { data } = await axios.get(url);
      const response = await axios.get(url);
      const cookie = response.headers["set-cookie"][0].split(';')[0]

      const $ = cheerio.load(response.data);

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
      try {
        const messagePage = await axios.get(`https://www.freelancermap.de${messageUrl}`, {
          headers: {
            'Cookie': cookie
          }
        });
        //const messagePage = await client.get(`https://www.freelancermap.de${messageUrl}`);

        const $$ = cheerio.load(messagePage.data);

        // Kombinierte Methode zur Extraktion von Informationen
        const contactName = $$('#messageView .message-contact-data td:contains("Name")').next().text().trim() ||
          $$('#messageView .name a').text().split('/')[0].trim();

        const contactCompany = $$('#messageView .message-contact-data td:contains("Firma")').next().text().trim() ||
          $$('#messageView .name a').text().split('/')[1].trim();

        const messageBody = $$('#messageView .message-body').text().trim(); // Text des Jobangebots
        const projectTitle = $$('#messageView .message-subject').text().trim(); // Betreff / Titel des Projekts

        const contactEmail = $$('#messageView .message-contact-data td:contains("E-Mail")').next().text().trim();

        return {
          title: projectTitle,
          start_date: '',
          duration: '',
          location: '',
          description: messageBody,
          company: contactCompany,
          contact_person: contactName,
          contact_email: contactEmail,
          source: "Freelancermap"
        };
      }
      catch (error) {
        console.log('Private Nachricht auf Freelancermap konnte nicht geöffnet werden.');
        return error;
      }

      // Strukturierte Rückgabe der Informationen

    } catch (error) {
      console.error('Error fetching message from Freelancermap:', error);
      throw new Error('Fehler beim Abrufen der Nachricht von Freelancermap');
    }
  }
};

const fetchJobOfferFromFreelanceDe = async (url) => {
  try {
    const cookie = await getFreelanceDeSSOCookie()

    const messagePage = await axios.request({
      url: url,
      withCredentials: true,
      headers: {
        "Cookie": cookie,
      }
    });

    const $ = cheerio.load(messagePage.data);

    let title = $('h1').text().trim();
    const start_date = $('li:has([data-original-title="Geplanter Start"])').text().trim();
    const end_date = $('li:has([data-original-title="Voraussichtliches Ende"])').text().trim();

    let duration = "nicht angegeben";
    if (end_date != "nicht angegeben") {
      duration = monthsBetween(start_date, end_date) + " Monate"
    }


    let location = $('li:has([data-original-title="Projektort"])').text().trim()


    /*   ???????????
      if (!location) {
        location = $('li:has([data-original-title="Remote-Einsatz möglich"])').text().trim()
      } */

    const description = $('div.panel-body.highlight-text').html().trim(); // Extracting full description
    let project_id;
    if (url.includes("https://www.freelance.de/Projekte/Projekt-")) {
      project_id = url.split("https://www.freelance.de/Projekte/Projekt-")[1].split("-")[0];
    } else {
      project_id = "";
    }
    let contact_person;
    if ($('.list-item-main .h5')?.text() != '') {
      contact_person = $('.list-item-main .h5').text().trim()
    }

    let company = $('p.company-name a').text().trim();;

    const contact_email = $('a[href^="mailto:"]').text().trim();;

    return {
      title,
      start_date,
      duration,
      location,
      description,
      company,
      contact_email,
      project_id,
      contact_person,
      source: "Freelance.de"
    };
  } catch (error) {
    console.error('Error fetching job offer:', error);
    throw new Error('Fehler beim Abrufen des Jobangebots');
  }
};
const getFreelanceDeSSOCookie = async (url) => {
  const heute = new Date();
  const validTill = freelanceSSO.cookieValidTill;

  if (validTill && heute < validTill) {
    return freelanceSSO.cookie;
  }

  const FormData = require('form-data');
  let data = new FormData();
  data.append('username', process.env.FREELANCEDEUSER);
  data.append('password', process.env.FREELANCEDEPASS);

  const response = await axios.request({
    method: 'post',
    withCredentials: true,
    url: "https://www.freelance.de/login.php",
    maxRedirects: 0,
    validateStatus: (status) => {
      return status >= 200 && status < 400; // Akzeptiere Statuscode 302 als gültigen Statuscode
    },
    headers: {
      ...data.getHeaders(),
      'Content-Length': data.getLengthSync(),
      'Cache-Control': 'no-cache',
      'Host': 'www.freelance.de'
    },
    data: data

  });

  const cookie = response.headers["set-cookie"][0].split(';')[0]

  freelanceSSO.cookieValidTill = new Date(new Date().getTime() + 29 * 24 * 60 * 60 * 1000);
  freelanceSSO.cookie = cookie
  return cookie
}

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

// Funktion zum Abrufen der E-Mail-Adresse von der Unternehmensseite
const fetchEmailFromCompanyURL = async (url) => {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    // E-Mail-Adresse aus dem <main> Container extrahieren
    const email = $('main.container #company .company-info-main div:contains("E-Mail:")').text().trim();

    if (email) {
      console.log('E-Mail-Adresse gefunden:', email);
      return email;
    } else {
      console.log('Keine E-Mail-Adresse gefunden.');
      return null;
    }
  } catch (error) {
    console.error('Fehler beim Abrufen der E-Mail-Adresse:', error);
    return null;
  }
};

module.exports = {
  fetchJobOfferFromURL,
  fetchMessageFromFreelancermap
};

const monthsBetween = (startDateStr, endDateStr) => {
  // Erstelle ein Mapping für die Monatsnamen
  const months = {
    "Januar": 0, "Februar": 1, "März": 2, "April": 3, "Mai": 4, "Juni": 5,
    "Juli": 6, "August": 7, "September": 8, "Oktober": 9, "November": 10, "Dezember": 11
  };

  // Extrahiere Monat und Jahr aus den Strings
  const [startMonthStr, startYear] = startDateStr.split(" ");
  const [endMonthStr, endYear] = endDateStr.split(" ");

  // Erstelle Date-Objekte mit dem Jahr und dem Monat
  const startDate = new Date(parseInt(startYear), months[startMonthStr]);
  const endDate = new Date(parseInt(endYear), months[endMonthStr]);

  // Berechne die Anzahl der Monate zwischen den beiden Daten
  const monthsDiff = (endDate.getFullYear() - startDate.getFullYear()) * 12
    + (endDate.getMonth() - startDate.getMonth());

  return monthsDiff;
};