# 🎉 Teacher Wrapped (MSt Healthcare Data Science · 2025-2026)

End-of-programme feedback, **Spotify Wrapped style**.

Instead of sending a sleepy 40-row spreadsheet survey at the end of the MSt in Healthcare Data Science, this is a colourful, liquid-glass web experience built for our cohort to rate **all 8 taught modules** and **41 unique teachers** (Module Leads + Guest Speakers, zero repeats, Module 9 Dissertation excluded) in a few minutes.

🌐 **Live site:** https://lainsm.github.io/teacherWrapper/

---

## ✨ What makes it fun (and actually useful)

- **Colourful liquid-glass lava stage** running at 60-120fps on pure GPU-composited animations, paired with big bold display typography and borderless frosted glass pills.
- **Module-by-module throwbacks**: kicks off each module with *"Remember when we were... on [dates]? What did you think of your teachers??"* so everyone actually remembers who taught what.
- **Research-backed 2-screen flow per teacher** (built to beat survey fatigue across 41 lecturers):
  1. **Teaching & Resources**: two quick 1-5 emoji rows on one card (plus a **No resources / N/A** chip) that auto-advance as soon as both are tapped.
  2. **Would you take them again? + Free-Text Note**: big **YES! / NOPE** cards plus an optional note box (*and a special **Critical Friends** 3-role prompt exclusively for Course Director Fatemeh Torabi*).
- **46 Healthcare & Health Data Science Brain Breaks**: a unique fun fact pops up between teachers (from Florence Nightingale's rose chart and John Snow's Soho pump to UK Biobank, ICD-10 oddities, and EHR label leakage).
- **Local portraits with zero external trackers**: 34 teacher portraits are bundled locally in `avatars/`, with bold monogram fallbacks for the remaining 7.
- **Final Wrapped Card + Confetti**: recaps your personal stats (teachers rated, % See Again, average teaching & resource scores, and your highest-rated module).

---

## 🔒 Zero login, zero tracking, £0 to run

Built for a 16-student cohort online without paying a penny or collecting a single bit of personal metadata:

- **No login, no cookies, no analytics, no third-party CDNs or fonts.**
- **Zero browser storage writes** in production mode.
- **Smart background auto-batching intake**: completed teachers save silently in the background via verified CORS `POST`s to a Google Sheet while you move at full speed (fast clicks automatically batch into single writes, with a `pagehide` `sendBeacon` safety net and Retry / Download Backup on the final screen).

---

## 🗂️ Inside the repo

- `index.html` : The entire self-contained frontend (HTML, CSS, JS, zero build step, zero dependencies).
- `avatars/` : 34 optimised local portraits (drop `<slug>.jpg` in here to add any of the remaining 7: `allan-lui.jpg`, `luis-tobalina.jpg`, `lucia-estelles.jpg`, `monica-della-rosa.jpg`, `zainab-tatis.jpg`, `fiona-heenrik.jpg`, `char-leung.jpg`).
- `apps-script.gs` : The Google Sheets Apps Script backend that powers live anonymous intake.

---

## 🚀 Want to remix or run your own?

1. **Spin up the Google Sheet backend (2 minutes)**
   - Create a blank Google Sheet and open **Extensions -> Apps Script**.
   - Paste the contents of `apps-script.gs` at the top level and click **Save**.
   - Click **Deploy -> New deployment -> Web app** (**Execute as:** Me, **Who has access:** Anyone) and copy the Web App URL.
   - The script automatically creates a bold, frozen **`Responses`** tab with 10 clean columns: `timestamp`, `moduleNumber`, `moduleName`, `role`, `teacherId`, `teacherName`, `teachingQuality`, `resourceQuality`, `seeAgain`, `comments` (plus formula-injection sanitisation and a 25s write lock for simultaneous classroom submissions).
2. **Connect `index.html`**
   - Open `index.html`, find `CONFIG`, and set `storageMode: "apps-script"` with your Web App URL in `endpointUrl` (leave `storageMode: "local"` for offline testing with the built-in Responses drawer).
3. **Publish free on GitHub Pages**
   - Push `index.html` and `avatars/` to `main`, enable **Settings -> Pages -> Deploy from a branch** (`main` / `/ (root)`), and share the link!
