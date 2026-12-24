# Portfolio

Static site built with [Astro](https://astro.build). No backend.

```bash
npm install     # also installs Node 24 inside the project
npm run dev     # http://localhost:4321
npm run build   # output in dist/
```

To add a project, create a Markdown file with the same name in `src/content/projects/en/`
and `es/`. The fields it needs are in
`src/content.config.ts`, and its drawing goes in `src/components/Figure.astro`.

Interface texts are in `src/i18n.ts` and contact links in `src/contact.ts`.

On Vercel, import the repository and keep the detected Astro settings.
