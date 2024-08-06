// server.js
const cds = require('@sap/cds');
const proxy = require('@sap/cds-odata-v2-adapter-proxy'); // Importieren der Bibliothek

const scheduler = require('./srv/scheduler');

cds.on('bootstrap', app => {
  // Aktivieren des OData V2 Adapters
  app.use(proxy());

  // Initialisieren des Schedulers
  scheduler();
  console.log('Scheduler initialized');
});

module.exports = cds.server;