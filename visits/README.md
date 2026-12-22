# Proluna visits
Phone page for property visits: pick a home, mark checks, add photos, dictate a note, share a PDF report through the phone's share menu (WhatsApp, Gmail).
- `index.html`, `app.js`: the app. `jspdf.umd.min.js`: jsPDF 2.5.1 (MIT).
- No client data in this repository. Homes, drafts and reports live only in the browser of the phone.
- Homes are loaded with a private setup link: `#s=` + base64url JSON `[[id, place, owner, greeting, lang, pool 0/1], ...]`. Never commit that link.
- Next visit = 10 working days, Portuguese national holidays excluded (`EVERY` in app.js).
