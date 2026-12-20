# Asyraf Reeza contact Worker

This Worker accepts contact-form submissions from https://asyrafreeza.hellogomogie.com and sends them through Resend to asyrafreeza@hellogomogie.com.

## Required GitHub configuration

Repository **Settings → Secrets and variables → Actions**:

Secrets:
- `CLOUDFLARE_API_TOKEN` — token with permission to deploy Workers and edit Worker secrets.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.
- `RESEND_API_KEY` — Resend API key.

Variable:
- `CONTACT_FROM_EMAIL` — a sender address on a domain verified in Resend, e.g. `Website Contact <website@YOUR-VERIFIED-DOMAIN>`.

The Worker custom domain is `contact-api.asyrafreeza.hellogomogie.com`. The Cloudflare zone must be active in the same account. Resend must have the sender domain verified before live delivery will work.

## Deployment

Merge/push the Worker files to `main`, then run **Actions → Deploy contact Worker** (or let a matching push trigger it). The workflow deploys the Worker and writes the Resend and sender secrets. Do not put API keys in source files.

## Cutover checklist

1. Confirm the GitHub Actions deployment succeeds.
2. Confirm `https://contact-api.asyrafreeza.hellogomogie.com` is provisioned and accepts CORS preflight from the portfolio site.
3. Submit a real test enquiry and confirm delivery to `asyrafreeza@hellogomogie.com`.
4. Only then change the website form from Formspree to this Worker endpoint and remove the old Formspree action.

The current website form deliberately remains on Formspree until the new service is deployed and tested, preventing a contact-form outage.
