# Personal Blog

Personal blog built with Astro, Markdown, and RSS, hosted on Cloudflare Workers.

## Development

- Use Astro components; do not add UI frameworks.
- Prefer native HTML and CSS features; use JavaScript only for behavior they cannot provide.
- Do not add code comments unless the user asks for them.
- Use `rem` for text and spacing, `px` for fixed details, flexible widths for layout, and unitless line heights.
- Use Tabler Icons for all interface icons. Keep their upstream SVG filenames in `public/icons/` and render them through `src/components/Icon.astro`.

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Post titles

- Use sentence case for blog post titles. Capitalize the first word of each sentence and any subtitle. Preserve the established capitalization of proper names, acronyms, and published book titles.

## Tags

- Before introducing a new tag, review existing tags to ensure it has a clear scope. Reuse an existing tag when it already fits.
- Assign tags only when a post provides enough context to meaningfully cover the topic; a passing mention is not enough.
- When introducing a new tag, review older posts and add it wherever the content meaningfully covers the same topic.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
