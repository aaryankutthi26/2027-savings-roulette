2027 SAVINGS ROULETTE - ANDROID OFFLINE-FIRST STARTER
=====================================================

FILES
- index.html: roulette app (daily draw, try again, continue, last 5, scrapbook, weekly/monthly/annual dashboard)
- manifest.json: installable app metadata
- sw.js: offline cache
- Code.gs: Google Apps Script receiver for Google Sheets

IMPORTANT
1. The app must be hosted on an HTTPS static host for Android Chrome to install it as a PWA and run its service worker.
2. Do not use the earlier online-only files.
3. App data is stored in this phone's Chrome site storage. Export a JSON backup regularly.
4. Weekly totals run Monday-Sunday. Monthly totals follow calendar months. The year dashboard shows all 2027 months.
5. The app only records a draw when Continue is tapped. Try Again does not record.
6. Google sync is a send-only, idempotent append. The app sends pending entries with a unique ID; the Apps Script ignores duplicates. Since browser no-cors requests cannot read the server response, the app says "Sync request sent" and asks you to check the Sheet. Retry is safe.

NEXT SETUP STEPS (we will do these together)
A. Host the app files on an HTTPS static host (e.g. GitHub Pages or Netlify).
B. Create a Google Apps Script project attached to your blank spreadsheet, paste Code.gs, replace SECRET with a long private random string, and deploy as a Web App.
C. Enter the Web App URL and same secret in the app's Sync & Backup tab.
D. Install from Chrome menu > Add to Home screen / Install app.
E. Test offline mode and sync.

Do not share the Web App URL or secret. The Apps Script access setting may need to be "Anyone" for browser-to-script requests to work; the secret is the additional write gate. Keep it private.
