# Pavithra's Task Tracker

Static site (HTML, CSS, JavaScript). No build step.

## Folder structure
- index.html: page structure
- css/style.css: styles
- js/app.js: all the logic (tasks are saved in the browser's localStorage)
- netlify.toml: Netlify settings

## Run locally
Open index.html in a browser.

## Deploy to Netlify
1. Go to app.netlify.com, then Add new site, then Deploy manually.
2. Drag the whole task-tracker folder onto the upload area.
3. Netlify gives you a link. Rename it under Site configuration if you like.

Or connect a GitHub repo: leave the build command empty and set publish directory to "."

## Note
Tasks are stored per browser and per device. Use the Backup / restore button to move them.
