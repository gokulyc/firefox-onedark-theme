# Firefox Theme Extension Template

A ready-to-use template for building and publishing a **Firefox theme extension**. Clone it, customize the colors and images, package it, and ship it.

## Features

- Manifest V2 theme extension scaffold
- Dynamic (animated) theme via `browser.theme.update`
- Static theme fallback example
- Icons in multiple sizes
- GitHub Actions for build & release
- Issue / PR templates

## Quick start

```bash
git clone https://github.com/tamimhasan/firefox-theme-template.git
cd firefox-theme-template
npm install
npm run setup   # interactive: name, description, author, id
npm run build
```

The packaged `.xpi` will be in `dist/`.

## Customize

1. Edit `src/manifest.json` (name, version, id).
2. Tweak colors in the `theme` block of `src/manifest.json`.
3. Rebuild with `npm run build`.

## Run in a browser

`npm start` (or `vp run start`) launches FireDragon with the theme loaded.
Use another Firefox build with `FIREFOX=firefox npm start` (any binary name or path).

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md).

## Install in Firefox (development)

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on**
3. Select `src/manifest.json`

## Package for AMO / release

```bash
npm run build
```

Then upload `dist/*.xpi` to https://addons.mozilla.org.

## Project structure

```
src/            extension source
scripts/        build helpers
docs/           documentation
.github/        GitHub templates & workflows
```

## License

MIT

## Credits

Extension icon: [Lucide](https://lucide.dev) `moon`, ISC License.
