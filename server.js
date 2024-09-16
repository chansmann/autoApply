// server.js
const cds = require('@sap/cds');
const proxy = require('@sap/cds-odata-v2-adapter-proxy'); // Importieren der Bibliothek
const scheduler = require('./srv/scheduler');
const express = require('express'); // Importiere express
const path = require('path'); // Zum Umgang mit Dateipfaden
const fs = require('fs'); // Zum Lesen der JSON-Datei

cds.on('bootstrap', app => {
  // Aktivieren des OData V2 Adapters
  app.use(proxy());



  // Express-Server für Entwicklungsumgebung (NODE_ENV=dev)
  if (process.env.NODE_ENV === 'dev') {
    const expressApp = express();

    // Route zum Befüllen der Testdaten
    expressApp.get('/testdata', (req, res) => {
      const jsonPath = './testdata/freelancede.json'
      //const jsonPath = './testdata/duplicates.json'
      const testDataPath = path.join(__dirname, jsonPath);

      // Versuche, die Datei freelancede.json zu laden
      fs.readFile(testDataPath, 'utf8', (err, data) => {
        if (err) {
          console.error('Fehler beim Lesen der Testdaten:', err);
          return res.status(500).json({ error: 'Fehler beim Laden der Testdaten.' });
        }
        try {
          const testData = JSON.parse(data); // JSON-Daten parsen
          scheduler.processMails(testData, true);
          res.json({ message: 'Testdaten geladen!', data: testData }); // Testdaten als JSON zurückgeben
        } catch (parseError) {
          console.error('Fehler beim Parsen der Testdaten:', parseError);
          res.status(500).json({ error: 'Fehler beim Parsen der Testdaten.' });
        }
      });
    });

    // Starte den Express-Server auf einem separaten Port (z.B. 4000)
    const expressPort = 4000;
    expressApp.listen(expressPort, () => {
      console.log(`Express server running on port ${expressPort}`);
    });
  } else {
    // Initialisieren des Schedulers
    scheduler.init();
    console.log('Scheduler initialized');
  }
});

module.exports = cds.server;
