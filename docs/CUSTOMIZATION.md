# Customization guide

## manifest.json

- `name`, `description`, `version`: displayed on AMO and in Firefox.
- `browser_specific_settings.gecko.id`: unique extension id. Generate a new one for your theme.

## Icon

- `src/icons/icon.svg`: Lucide `moon` (https://lucide.dev, ISC). Used for all icon sizes.

## Colors

This is a static theme: all colors are in the `theme.colors` object of `src/manifest.json` (One Dark palette). See https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/theme for every key.
