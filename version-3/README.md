# Build & Run — public landing page V5.0.5

**This is only buildandrun.net.** Its main call to action, “Make a website,” opens https://app.buildandrun.net. The larger application is in a different repository and is not included or modified.

The existing client login link continues to point to https://admin.buildandrun.net/login. This single landing page does not contain services detail pages, pricing, application features, project directories, support forms or checkout. Its social preview, canonical URL, sitemap and robots file refer to https://buildandrun.net.

## Preview locally

Use Node.js 20.9 or later:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Confirm the headline is “Your next website starts here.” The package name is `build-and-run-homepage` and version is `5.0.5`.

## Verify before deploying

```bash
npm run lint
npm run build
npm test
```

## Integrate into the existing homepage repository

The project folder is intentionally named `version-3` so that the existing deployment root can stay the same. First preview this extracted folder independently. Back up the old `version-3` folder, and replace it in the **BR-HOMEPAGE repository only**. Do not copy into the app repository. Do not merge files over the old Liftoff scaffold: it contains unused API routes and metadata. Keep the outer Git repository and its .git directory intact.

Deploy via your existing homepage hosting project with root directory `version-3`; public domain `buildandrun.net`. The main app is separately deployed to `app.buildandrun.net`. Check both link destinations and the page appearance after deploying.

No service configuration or API credentials needed for the landing page.
