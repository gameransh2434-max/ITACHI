# ITACHI — Website

Static landing page for the ITACHI Discord bot.

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `itachi-website`).
2. Push the contents of this folder to the repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under *Source* pick **Deploy from a branch** → branch `main` → folder `/ (root)`.
5. Save. After ~1 minute the site is live at `https://<your-username>.github.io/<your-repo>/`.

## Customising

- **Bot avatar:** open `script.js` and set `BOT_AVATAR_URL` to your bot's avatar CDN link.
- **Online check:** set `BOT_STATUS_URL` in `script.js` to your bot's keep-alive URL (the
  Flask server in `bot/itachi.py` listens on port `19346`). The badge will turn green when
  the URL is reachable.
- **Bot ID / invite:** edit `BOT_ID` in `script.js`.

© MADARAX Development™ — All copyright reserved.
