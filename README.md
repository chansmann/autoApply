# Getting Started

Welcome to your new project.

It contains these folders and files, following our recommended project layout:

File or Folder | Purpose
---------|----------
`app/` | content for UI frontends goes here
`db/` | your domain models and data go here
`srv/` | your service models and code go here
`package.json` | project metadata and configuration
`readme.md` | this getting started guide


## Next Steps

- Create a Path /scripts/renew_cf_token.sh
- Put following content inside

```bash
#!/bin/bash

# URL Ihrer Cloud Foundry API
CF_API="https://api.cf.eu10.hana.ondemand.com"
# Ihre Anmeldedaten
CF_USERNAME="<Your Username on BTP>"
CF_PASSWORD="<Your Password on BTP>"
CF_ORG="ruff_consult_rcaws"
CF_SPACE="employeeprofile-prod"

# Anmeldung bei Cloud Foundry
cf login -a $CF_API -u $CF_USERNAME -p $CF_PASSWORD -o $CF_ORG -s $CF_SPACE
```
- Run `./scripts/renew_cf_token.sh` to login to cloudfoundry.

- Create a `.env` file like shown in `.env.example`. You can get all API-Keys and Login Data from 1Password Vault ProjektGPT

## Deoployment
- mbt build -t gen
- cf deploy ./gen/auto-apply_1.3.0.mtar
- cf bind-service auto-apply-srv employeeprofile-auth
- cf bind-service auto-apply-srv employeeprofile-db
- cf restage auto-apply-srv

## Learn More

Learn more at https://cap.cloud.sap/docs/get-started/