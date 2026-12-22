# 🌸 Dr. Alekhya & Hari Krishna Wedding • Google Sheets RSVP Setup Guide

Connect your wedding website's RSVP form directly to a live **Google Sheet Executive Dashboard** (tracking total responses, total guests, ceremony-by-ceremony counts, and blessings).

---

### Quick Setup (Takes ~1 Minute):

1. **Create Your Google Sheet**:
   - Open [Google Sheets](https://sheets.new).
   - Rename the spreadsheet (top-left) to `Alekhya & Hari Krishna Wedding RSVPs`.
   - Rename the bottom sheet tab from `Sheet1` to **`RSVP Responses`**.

2. **Open Apps Script**:
   - Click **Extensions** > **Apps Script** in the top menu.
   - Delete any starter code in `Code.gs`.

3. **Paste & Save the Script**:
   - Copy the entire contents of [`google-sheet-script.gs`](./google-sheet-script.gs) and paste it into `Code.gs`.
   - Press `Ctrl + S` to save.

4. **Run `setupSheet`**:
   - In the top toolbar dropdown (next to Debug), select **`setupSheet`**.
   - Click **▶ Run**.
   - When prompted for authorization: **Review permissions** > choose your Google Account > **Advanced** > **Go to Untitled project (unsafe)** > **Allow**.
   - Switch back to your Google Sheet tab to confirm the Royal Maroon & Gold dashboard appeared.

5. **Deploy as a Web App**:
   - Click **Deploy** (top-right) > **New deployment**.
   - Click the gear icon ⚙️ beside *Select type* > pick **Web app**.
   - **Description**: `Alekhya & Hari Krishna RSVP Webhook`
   - **Execute as**: `Me`
   - **Who has access**: **`Anyone`** *(important so guests do not need a Google login to submit)*.
   - Click **Deploy**, authorize if asked, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

6. **Connected Web App URL**:
   - Connected in `src/data/wedding-data.ts`:
     `https://script.google.com/macros/s/AKfycbzQNYJva6qbFmPGH6eOkRURFL4rY367fr_iPuFgIV5vhap8wEGyuk2bEiHMCFCxp0hP/exec`
