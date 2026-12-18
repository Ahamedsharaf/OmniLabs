# Orsen Labs app directory

An unlisted public directory at `https://orsenlabs.com/apps`. Cloudflare routes this exact HTTPS URL to the directory Worker; it does not redeploy or replace the main site Worker, change navigation, or add a sitemap entry. The route excludes URLs with query strings. The directory and its official app icons are bundled together. App cards link to the official public product pages.

To update the directory, edit `worker.mjs`, then deploy this config from the `deploy/app-directory` folder. This is separate from the website production build. Keep alternate Worker URLs disabled.
