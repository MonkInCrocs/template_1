# Google Sheet → JSON Auto-Sync Setup (No API Key Needed)

This connects a normal **Google Sheet** to your clinic website's `rates.translated.json` using **Google Apps Script**. The clinic owner only edits **Service Name (English)** and **Fee (₹)**—Marathi and Hindi are auto-translated for free with Apps Script’s built-in `LanguageApp.translate()` (zero API keys), and a daily trigger updates the JSON **only when something changed**.

---

## 1. Create the Google Sheet
1. Create a new Google Sheet (e.g., **Clinic Rate List**).
2. Open **Extensions → Apps Script**.
3. Delete the placeholder code in `Code.gs`, paste the contents of [SyncRates.gs](SyncRates.gs), and click **Save**.
4. Reload the Google Sheet. A new menu **Clinic Rates** appears at the top.
5. Click **Clinic Rates → Create / Format Sheet Headers** (authorize when prompted).

### Sheet columns
| Col | Name | Who edits | Notes |
| --- | --- | --- | --- |
| A | `UID (Auto)` | Auto | Leave blank for new rows — script assigns `RATE-0001`, `RATE-0002`, etc. |
| B | `Service Name (English)` | Client | Type in English only |
| C | `Fee (₹)` | Client | Number (`500`) or text (`500–800`) |
| D | `Active` | Client | Checked/blank = shown on website; unchecked = hidden without deleting UID |
| E | `Marathi (Auto / Editable)` | Auto / Client | Auto-filled; can be manually corrected if needed |
| F | `Hindi (Auto / Editable)` | Auto / Client | Auto-filled; can be manually corrected if needed |
| G | `Last Translated Source` | Hidden | Auto-managed; tracks when English text changes |

---

## 2. Choose Where to Write `rates.translated.json`

### Option A (Recommended): Auto-commit to GitHub
Works smoothly with **GitHub Pages, Netlify, Vercel, or Cloudflare Pages** (each commit auto-updates the live site):
1. In GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Select **only** your clinic website repository.
   - Permissions: **Repository permissions → Contents → Read and write**.
   - Copy the token.
2. In Apps Script: **Project Settings (gear icon) → Script Properties → Add script property**:
   - Property: `GITHUB_TOKEN`
   - Value: *(paste token)*
3. At the top of `SyncRates.gs`, fill in:
   - `GITHUB_OWNER`: your GitHub username/org
   - `GITHUB_REPO`: your repository name
   - `GITHUB_BRANCH`: usually `"main"`
   - `GITHUB_PATH`: `"rates.translated.json"` (or `"folder/rates.translated.json"` if inside a subfolder)

### Option B: Google Drive Only
Leave `GITHUB_OWNER` and `GITHUB_REPO` blank. On the first sync, the script creates `rates.translated.json` in your Google Drive and saves its `DRIVE_FILE_ID` in **Script Properties**, updating the same file in place on future changes.

*(You can use both options together if you want a Drive backup alongside GitHub commits.)*

---

## 3. Run Once & Enable the Daily Schedule
1. Add your clinic services and fees to rows 2+ (leave `UID`, `Marathi`, and `Hindi` blank).
2. Click **Clinic Rates → Sync Now (Check & Update JSON)**.
   - Serialized UIDs and Marathi/Hindi translations appear in the Sheet.
   - `rates.translated.json` is written automatically.
   - Running **Sync Now** again with no edits logs `"No changes detected… Skipping JSON write."`
3. Click **Clinic Rates → Enable Daily Sync (2 AM)**.
   - The script now runs **once a day (~2:00 AM IST)** automatically.

---

## How it connects to the website
[app.js](../app.js) already checks for `rates.translated.json` first and renders it directly with zero extra configuration needed. When the Sheet updates `rates.translated.json`, the website automatically displays the latest fees, localized Marathi/Hindi labels, and updated date.
