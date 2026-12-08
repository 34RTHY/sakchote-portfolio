/**
 * Persona themes. Each one re-skins the whole document through CSS variables
 * defined under [data-theme="<id>"] in app/globals.css. To add a persona, add an
 * entry here and a matching block of variables there.
 */
export interface Theme {
  id: string;
  label: string;
  note: string;
  /** What is different in this persona besides colour. Implemented with .only-<id> elements and in Waveform. */
  egg: string;
  /** Paper, ink and accent, for the little swatch on the switch. */
  swatch: [string, string, string];
}

export const themes: Theme[] = [
  { id: "datasheet", label: "Datasheet", note: "The printed spec sheet.", egg: "Sine-wave signal and a REV seal; pressing the seal stamps APPROVED on the sheet; fine print in the footer.", swatch: ["#ffffff", "#141414", "#d0122f"] },
  { id: "night-shift", label: "Night shift", note: "Same sheet, lab lights off.", egg: "Pager heartbeat signal, a crescent ON CALL seal that acknowledges the page when pressed, a live Bangkok clock in the band, a blinking caret after the name, a night-only ticker line.", swatch: ["#111315", "#eeede8", "#ff5d6c"] },
  { id: "blueprint", label: "Blueprint", note: "Drafted in white on blue.", egg: "Drafting grid, square clock signal, a SCALE 1:1 seal that toggles rulers when pressed, a dimension line on the name, dashed frames, centre lines after section titles, a title block in the footer, crosshair cursor.", swatch: ["#0f3a8c", "#f3f7ff", "#ffd84d"] },
];

export const defaultTheme = themes[0].id;
