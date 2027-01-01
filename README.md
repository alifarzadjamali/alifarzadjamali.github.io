# Ali (Farzad) Jamali - portfolio

I keep my projects, publications and CV on [my portfolio](https://alifarzadjamali.github.io/). The project pages link back to the code and experiments on GitHub.

## Licence

The site code and project documentation are available under the [MIT License](LICENSE). The personal CV in `public/Ali_Jamali_CV.pdf` is provided as a public download, but it is not licensed for reuse as part of the site code.

I built the site with React, TypeScript, Vite, Tailwind CSS and Motion. It runs as a static site on GitHub Pages.

## Local setup

Use Node.js 22 or newer. From this folder:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production preview:

```sh
npm run build
npm run preview
```

Quality checks:

```sh
npm run lint
npm run typecheck
npm run build
```

On Windows PowerShell with script execution disabled, use `npm.cmd` instead of `npm`.

## Edit content

All portfolio copy, project cards, links, and CV metadata live in [`src/content.ts`](src/content.ts). Layout is in [`src/App.tsx`](src/App.tsx); styling is in [`src/styles.css`](src/styles.css). The main page metadata is in [`index.html`](index.html).

The [project index](https://alifarzadjamali.github.io/projects/) links each summary to its public repository. Update the downloadable CV when the files in `cv-source/` change. If the site domain changes, update the canonical URLs, social previews, `robots.txt` and sitemap together.

## Deploy to GitHub Pages

This folder is the root of the public `alifarzadjamali.github.io` repository. The repository name is required for the GitHub Pages user domain.

In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The workflow in `.github/workflows/deploy.yml` runs `npm ci`, `npm run build`, uploads `dist`, and deploys it using the official GitHub Pages actions on pushes to `main` or manual dispatch. Vite's base is `/` for the user domain.

Pushing to `main` triggers the deployment workflow. Keep the site content and CV current before each push.

## Maintenance

- Update dependencies deliberately and commit the resulting `package-lock.json`; CI uses the lockfile with `npm ci`.
- Run lint, type checking, and build after content or dependency changes.
- Review project links and time-sensitive profile statements periodically.
- Keep the downloadable CV current when the source files change.
