# Gotown (Web app for the home screen)

Files to put at the top of a GitHub Pages site. Nothing here has been uploaded yet.

- index.html: the Gotown page (same as the claude.ai version, without the claude.ai sync)
- manifest.webmanifest: name, colours, icons, full-screen (standalone) display
- sw.js: keeps a copy on the phone so it opens offline
- apple-touch-icon.png (180), icon-192.png, icon-512.png, favicon-64.png: the Gotown icon

Install: open the Pages URL in Safari on iPhone or iPad, Share > ホーム画面に追加.

Differences from the claude.ai version:
- Progress is saved only in that browser (localStorage). iPhone and iPad don't share it, and the claude.ai version's progress doesn't carry over.
- Safari can delete site data of a site not opened for a long time (about 7 days without use for sites not added to the home screen); a home-screen app is kept.
- Anyone with the URL can open the page.
