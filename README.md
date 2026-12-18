# BISP PMT Calculator (Firefox Extension)

An independent, offline browser extension that estimates a household Proxy Means Test (PMT) score for Pakistan's Benazir Income Support Programme (BISP). It is published by [SchemesAlert](https://schemesalert.pk/), an independent informational website about Pakistan welfare schemes.

## What is a PMT score?

The PMT score is a welfare-ranking score calculated from household survey data collected under the National Socio-Economic Registry (NSER). Instead of measuring income directly, the survey records observable indicators such as household size, education, housing, assets, and employment, and combines them into a single score. Lower scores generally indicate a poorer household; higher scores indicate a better-off household.

## The eligibility threshold

For BISP Kafalat, households with a PMT score at or below about 32 are generally treated as eligible, subject to the programme's current rules, verification, and any additional criteria. The exact cut-off and conditions can change, and only an official NSER survey and BISP verification decide real eligibility. This calculator cannot register anyone, change a score, or confirm eligibility.

If you want to understand how a score is checked in practice, read this guide to [pmt score check by cnic](https://schemesalert.pk/check-pmt-score-bisp/).

## How this calculator works

Open the extension popup and answer questions about the household. Typical inputs include:

- Household size and number of children
- Education level of the household head
- Housing type, rooms, and basic facilities
- Ownership of assets such as a vehicle, land, or livestock
- Employment and income-related indicators

The extension applies weighted points to your answers and shows an estimated PMT score, together with a plain-language indication of whether that estimate falls below or above the roughly 32-point threshold.

**Estimate disclaimer:** the result is an educational estimate based on publicly understood PMT factors. It is not the official NSER formula, it does not use government data, and your official score may differ. Always rely on official BISP channels for your actual status. For the official-style eligibility check process, see this explanation of [8171 check online](https://schemesalert.pk/bisp-8171-check-eligibility/).

## Files in this repository

- `manifest.json` — Firefox extension manifest
- `popup.html` — calculator page markup
- `popup.css` — calculator styles
- `popup.js` — calculator logic

## Installation in Firefox

1. Download or clone this repository and unzip it if needed.
2. Open Firefox and go to the debugging page for add-ons (`about:debugging#/runtime/this-firefox`).
3. Choose **Load Temporary Add-on**.
4. Select the `manifest.json` file from this repository.
5. Click the extension icon in the Firefox toolbar to open the calculator popup.

Temporary add-ons are removed when Firefox closes, so repeat these steps if you want to use it again in a new session.

## Privacy: no data collection

The calculator runs entirely in your browser. It does not collect, transmit, store, or sell personal data, CNIC numbers, or your answers. Nothing you type into the popup is sent to SchemesAlert or to any third party.

## Independence disclaimer

SchemesAlert is an independent publisher of guides about Pakistan welfare schemes. It is not affiliated with, endorsed by, or acting on behalf of BISP, the Government of Pakistan, or any government department. This extension is provided for information and education only and does not guarantee eligibility for any programme or payment.
