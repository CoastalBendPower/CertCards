# CBPS Cert Cards

Live employee training certification cards for Coastal Bend Power Services.

- `index.html` is the card page. Open it as `https://coastalbendpower.github.io/CertCards/?t=<token>`.
- `config.js` sets the data source (`CERT_CARDS_API`). To move the backend (Google Sheets now, M365 or Cloudflare later), change only this file.
- `qrcode.js` is qrcode-generator v2.0.4 (MIT, Kazuhiko Arase).

No training records are stored in this repository. Each card loads its data live from the backend using the employee's private token.
