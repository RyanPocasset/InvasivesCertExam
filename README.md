# RI Pesticide Exam Prep

A study tool for contractors preparing for Rhode Island's commercial pesticide applicator exams: the closed-book Commercial Applicator License exam (core + RI law) and the open-book Category 2 Forest exam. Built for Pocasset Pokanoket Land Trust's contractor training, with herbicide crews doing invasive-plant work in mind.

**Live site:** `https://<your-username>.github.io/<repo-name>/` once GitHub Pages is on (steps below).

## What's in it

- **Practice:** 220 original questions across 13 topics, each with an explanation and the rule or manual chapter to read. Missed questions come back more often, and a readiness meter tracks every topic.
- **Mock exams:** a timed 50-question license-exam mix and a 25-question Category 2 primer, graded against 70%, with a review of every miss.
- **Study notes and flashcards:** a note for each topic with the RI numbers to memorize, plus 58 flashcards.
- **Math:** calibration and mixing drills with worked answers, and six field calculators (percent mix, product per tank, 1/128-acre backpack calibration, acres, boom output, ground speed).
- **Roadmap and exam day:** a "which credential do you need" picker, the licensing steps with fees, a live renewal calendar, contacts, and a checklist for the proctored online exam.

It's plain HTML, CSS and JavaScript with no build step. Progress is saved in each person's own browser (localStorage); nothing is sent anywhere. The only outside request is Google Fonts.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `ri-pesticide-exam-prep`. On a free account it has to be public for Pages to work.
2. Add these files to it.
   - **With git:**
     ```bash
     cd ri-pesticide-exam-prep
     git init -b main
     git add .
     git commit -m "RI pesticide exam prep"
     git remote add origin https://github.com/<your-username>/ri-pesticide-exam-prep.git
     git push -u origin main
     ```
   - **Through the website:** open the empty repo, choose **uploading an existing file**, drag in everything from this folder and commit. Browsers often skip hidden files, so check that `.github/workflows/check.yml` made it. If it didn't, use **Add file → Create new file**, name it `.github/workflows/check.yml` and paste the contents in. The site works without it; it only adds the automatic check.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then **Save**.
4. After a minute or two the Pages screen shows the live link, `https://<your-username>.github.io/<repo-name>/`.

## Preview on your computer

Double-click `index.html`; it runs straight from the folder. Or run `python3 -m http.server` here and open <http://localhost:8000>.

## Files

| File | What it holds |
|---|---|
| `index.html` | The app: layout, styles, logic, plus the roadmap and exam-day pages |
| `content.js` | Topics, the mock-exam blueprint, study notes and flashcards |
| `questions.js` | The question bank |
| `favicon.svg` | Browser tab icon |
| `tools/check.js` | Validates everything before it goes live |
| `.github/workflows/check.yml` | Runs the check on every push |

## Editing questions

Each question in `questions.js` sits on one line:

```js
{"id":"ri8","t":"ri","q":"How long must a RI commercial applicator keep application records?","a":["2 years from the application date","6 months from the application date","1 year from the application date","5 years from the application date"],"e":"Commercial records are kept at least two years and shown to DEM on reasonable request.","r":"§2.6(B)"},
```

- `id` must be unique. `t` is the topic: `ri`, `fed`, `label`, `tox`, `ppe`, `env`, `tsd`, `form`, `mix`, `equip`, `ipm`, `pro` or `herb` (Category 2).
- `a` holds exactly four answers with the **correct one first**. The app shuffles them.
- `e` is the explanation shown after answering; `r` is where to read more.
- Keep the correct answer about as long as the wrong ones, or people learn to pick the longest. The check warns when one stands out.
- Inside the text, use curly quotes (“ ”) or `\"`. Apostrophes are fine.

Run `node tools/check.js` before you push (it needs [Node.js](https://nodejs.org)). It fails on anything that would break the site: a missing comma, a duplicate id, an unknown topic, a question without four answers. Once the files are on GitHub, the same check runs on every push; a red X next to a commit means fix or revert that edit, because GitHub Pages publishes whatever is on `main`.

To add a topic, add it to `topics` in `content.js`, give it a study note in `modules`, and (for the license mock) a count in `blueprint`. The blueprint's counts add up to the 50-question mock.

## Keeping it current

Rules, fees and dates were checked on December 2, 2026 against RIDEM's exam and licensing pages, 250-RICR-40-15-2 and RIGL 23-25. Review these each fall, before renewal season:

- Exam convenience fee ($26.13), license fee ($30), certification fee ($45): roadmap in `index.html`; RI study note and flashcards in `content.js`
- Expiration dates, bond and insurance amounts and other RI rules: RI study note in `content.js` and questions `ri1` to `ri42` in `questions.js`
- Renewal windows and grace periods: `renderRenew()` in `index.html`
- Online exam requirements (LockDown Browser, operating systems, bandwidth): `CL1` and `CL2` in `index.html`
- Phone numbers and DEM scheduling contacts: "Who to call" in `index.html`
- URI prep class price and schedule, Cornell manual edition and price: roadmap in `index.html`

Update the "checked" date in the footer of `index.html` and here when you do.

## Not an official RIDEM product

The questions and notes are original study material, not RIDEM's exam bank. RIDEM doesn't publish its question count, time limit or passing score, so the mock formats and the 70% target are practice choices. Always follow the label and current DEM guidance.

## Sources

- [RIDEM: Pesticide Safety & IPM Training](https://dem.ri.gov/natural-resources-bureau/agriculture-and-forest-environment/agriculture/pesticides/pesticide-safety-training) (exam sign-up, fees, format)
- [RIDEM: Pesticide licenses and renewal dates](https://dem.ri.gov/natural-resources-bureau/agriculture-and-forest-environment/agriculture/pesticides)
- [250-RICR-40-15-2, Rules and Regulations Relating to Pesticides](https://rules.sos.ri.gov/regulations/part/250-40-15-2)
- [RIGL 23-25, Pesticide Control Act](https://webserver.rilegislature.gov/Statutes/TITLE23/23-25/INDEX.htm)
- [National Pesticide Applicator Certification Core Manual (2014, EPA PDF)](https://www.epa.gov/system/files/documents/2022-09/national-pesticide-applicator-cert-core-manual-2014.pdf)
- [URI Pesticide Safety Education Program](https://web.uri.edu/pse/pat-training/)
- [Cornell Store: category manuals](https://www.cornellstore.com/books/cornell-cooperative-ext-pmep-manuals)

## License

No license file is included, so default copyright applies and others can't reuse the code or content without permission. Add a license if you want to allow that.
