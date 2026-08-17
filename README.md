# HelpMI — Original Connected Health Product Vision

HelpMI was conceived in 2015 as a patient-centred digital health ecosystem. An early prototype was developed and explored with healthcare participants in Pune between approximately 2015 and 2017. This interactive portfolio simulation brings the original product thinking to life; it is not a live healthcare product.

## What this product vision shows

### Built / prototyped

- Patient records and longitudinal health history
- Medical document upload and OCR-assisted digitisation
- Patient identity concept
- Patient-authorised doctor access
- Diagnostics connectivity

### Explored / early workflow

- Emergency and blood-network coordination
- Hub-and-spoke remote care / telemedicine

### Future product vision

- Healthcare wallet / care credit
- Insurance discovery

## Connected interactive simulation

The demo follows one fictional journey across three roles: Aarav Mehta, Dr. Maya Shah and Precision Diagnostics. Booking, consent, prescriptions, diagnostic orders, partner selection, diagnostic appointments, sample tracking, reports, notifications and follow-up all use one typed shared state.

State changes are implemented through a central React reducer and domain actions. Device-local demo progress is saved in `localStorage`, so refresh and role switching preserve the current journey. **Resume Demo** restores that saved progress; **Reset Demo** returns every module to the deterministic fictional seed state.

## Run locally

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 4178 --strictPort
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Safety

All users, records, identifiers, OTPs, results, appointments and workflows are fictional. The application has no real Aadhaar/UIDAI, medical, emergency, blood-donor, video, payment, credit, insurance, SMS, map or healthcare-system integration. It provides no diagnosis or medical advice.

The authoritative requirements are preserved in `helpmi-product-spec.md`.
