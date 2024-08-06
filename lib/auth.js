// lib/auth.js
const { ConfidentialClientApplication } = require('@azure/msal-node');

const config = {
  auth: {
    clientId: process.env.OAUTH_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${process.env.OAUTH_TENANT_ID}`,
    clientSecret: process.env.OAUTH_CLIENT_SECRET
  }
};

const cca = new ConfidentialClientApplication({
  auth: config.auth
});

const getAccessToken = async () => {
  const authResult = await cca.acquireTokenByClientCredential({
    scopes: ['https://graph.microsoft.com/.default']
  });

  return authResult.accessToken;
};

module.exports = { getAccessToken };
