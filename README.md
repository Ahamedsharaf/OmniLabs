# Orsen Labs

**Creative. Automation. Software.**

The studio builds AI creative, automates repetitive work, and develops websites and software for businesses. This repo is the entry point for the studio website, case studies, and app directory.

[Live site](https://orsenlabs.com/) · [App directory](https://orsenlabs.com/apps) · [Source code](https://github.com/Ahamedsharaf/OmniLabs/tree/feature/orsen-app-directory)

## Find the site or source

| Link | What is there |
| --- | --- |
| [orsenlabs.com](https://orsenlabs.com/) | Orsen Labs services, case studies, and project pages |
| [App directory](https://orsenlabs.com/apps) | Links to Berry, Aftermagic, Loopnet, Utsushi, BlueNet, and Gedgo |
| [Website source branch](https://github.com/Ahamedsharaf/OmniLabs/tree/feature/orsen-app-directory) | React, Vite, Cloudflare build configuration, tests, and deployment source |

The default branch is a documentation entry point and does not contain the application files. Switch to the website source branch to build or contribute.

## Work on the site locally

The source branch requires the Node 24 line documented there.

```sh
git clone --branch feature/orsen-app-directory https://github.com/Ahamedsharaf/OmniLabs.git
cd OmniLabs
npm ci
npm run dev
```

Use `npm run build` for the production bundle and `npm test` for the source branch's tests. See its [README](https://github.com/Ahamedsharaf/OmniLabs/blob/feature/orsen-app-directory/README.md) for branch-specific deployment, content, and inquiry configuration. This documentation update does not deploy the site.
