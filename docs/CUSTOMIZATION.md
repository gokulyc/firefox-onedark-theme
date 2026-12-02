# Customization guide

## manifest.json

- `name`, `description`, `version`: displayed on AMO and in Firefox.
- `browser_specific_settings.gecko.id`: unique extension id. Generate a new one for your theme.

## Images

- `src/images/theme_frame.png`: main toolbar/header background. Recommended 1920x1080 or larger.
- Icons: `src/icons/icon-*.png`.

## Colors

All colors are defined in `src/background.js` inside `browser.theme.update`. You can also use a static theme by removing the background script and putting colors in `manifest.json` under `theme`.

## Static vs dynamic

- Static: colors/images fixed in manifest. Simpler, no JS.
- Dynamic: use `browser.theme.update` to animate. Requires `permissions: ["theme"]`.

To switch to static, remove the `background` and `permissions` fields and add a `theme` object to manifest.json.
