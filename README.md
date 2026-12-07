# OTP MD V1 Professional v2.0

## Bot-Hosting.net deployment
- Node.js 20+
- Upload/extract the project
- Run `npm install`
- Start with `npm start`
- Keep `sessions/` persistent
- Never publish `.env` or session credentials

## Pairing
Default pairing/owner number: 255765050916.
Start the bot and enter the displayed pairing code in WhatsApp:
Settings → Linked devices → Link a device → Link with phone number.

## Included
50+ command endpoints, plugin loader, professional bordered menu, phone pairing, automatic reconnect, anti-delete, anti-link, AFK, group moderation, profile-picture getter, view-once helper, temp mail, always-online presence, auto-read, typing/recording presence, status view/like/react, owner controls, rate limiting and database structure.

## Automation toggles
Set these in `.env`:
ALWAYS_ONLINE=true
AUTO_READ=true
AUTO_TYPING=true
AUTO_RECORDING=false
AUTO_STATUS_VIEW=true
AUTO_STATUS_LIKE=true
AUTO_STATUS_REACT=false

Do not enable typing and recording together; typing takes priority.

## Notes
Anti-delete only works for messages the bot received/cached before deletion. It is not a guaranteed archive.
Temp mail is for temporary use only; do not use it for important/private accounts.
Downloader/AI/weather/translation/sticker conversion commands are safe provider endpoints until you add your chosen APIs/tools.
