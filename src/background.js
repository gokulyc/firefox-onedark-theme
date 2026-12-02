const TEXT = "rgb(235, 240, 255)";
const ACCENT = "rgb(95, 255, 208)";
const FRAME_IMAGE = "images/theme_frame.png";

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

const start = Date.now();

function updateTheme() {
  const t = (Date.now() - start) / 1000;

  const frame = hslToRgb(248 + 22 * Math.sin(t * 0.18 + 1.0), 55, 8 + 2 * Math.sin(t * 0.5));
  const toolbar = hslToRgb(220 + 45 * Math.sin(t * 0.28 + 2.0), 55, 20 + 4 * Math.sin(t * 0.6));
  const field = hslToRgb(255 + 35 * Math.sin(t * 0.22 + 3.0), 50, 28 + 4 * Math.sin(t * 0.45 + 1.0));
  const line = hslToRgb(185 + 55 * Math.sin(t * 0.4), 90, 65 + 5 * Math.sin(t * 0.8));

  const frameStr = `rgb(${frame[0]}, ${frame[1]}, ${frame[2]})`;
  const toolbarStr = `rgba(${toolbar[0]}, ${toolbar[1]}, ${toolbar[2]}, 0.55)`;
  const fieldStr = `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.6)`;
  const lineStr = `rgb(${line[0]}, ${line[1]}, ${line[2]})`;
  const toolbarSolid = `rgba(${toolbar[0]}, ${toolbar[1]}, ${toolbar[2]}, 0.95)`;
  const fieldSolid = `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`;

  browser.theme.update({
    images: { theme_frame: FRAME_IMAGE },
    colors: {
      frame: frameStr,
      frame_inactive: `rgb(${Math.max(frame[0]-10,0)}, ${Math.max(frame[1]-10,0)}, ${Math.max(frame[2]-10,0)})`,
      tab_background_text: TEXT,
      tab_text: TEXT,
      tab_line: lineStr,
      tab_loading: lineStr,
      tab_selected: `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`,
      toolbar: toolbarStr,
      toolbar_text: TEXT,
      bookmark_text: TEXT,
      icons: TEXT,
      icons_attention: lineStr,
      button_background_active: `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`,
      button_background_hover: `rgba(${toolbar[0]}, ${toolbar[1]}, ${toolbar[2]}, 0.7)`,
      toolbar_field: fieldStr,
      toolbar_field_text: TEXT,
      toolbar_field_border: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      toolbar_field_focus: `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`,
      toolbar_field_text_focus: TEXT,
      toolbar_field_highlight: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.6)`,
      toolbar_field_highlight_text: frameStr,
      toolbar_top_separator: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      toolbar_bottom_separator: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      toolbar_vertical_separator: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      popup: toolbarSolid,
      popup_text: TEXT,
      popup_border: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      popup_highlight: `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`,
      popup_highlight_text: TEXT,
      sidebar: toolbarSolid,
      sidebar_border: `rgba(${line[0]}, ${line[1]}, ${line[2]}, 0.4)`,
      sidebar_text: TEXT,
      sidebar_highlight: `rgba(${field[0]}, ${field[1]}, ${field[2]}, 0.8)`,
      sidebar_highlight_text: TEXT,
      ntp_background: frameStr,
      ntp_card_background: fieldSolid,
      ntp_text: TEXT
    },
    properties: {
      additional_backgrounds_alignment: ["top"],
      additional_backgrounds_tiling: ["no-repeat"],
      color_scheme: "dark",
      content_color_scheme: "dark"
    }
  });
}

browser.runtime.onStartup.addListener(updateTheme);
browser.runtime.onInstalled.addListener(updateTheme);

updateTheme();
setInterval(updateTheme, 120);