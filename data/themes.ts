/**
 * Persona themes. Each one re-skins the whole document through CSS variables
 * defined under [data-theme="<id>"] in app/globals.css. To add a persona, add an
 * entry here and a matching block of variables there.
 */
export interface Theme {
  id: string;
  label: string;
  note: string;
  /** Paper, ink and accent, for the little swatch on the switch. */
  swatch: [string, string, string];
}

export const themes: Theme[] = [
  { id: "datasheet", label: "Datasheet", note: "The printed spec sheet.", swatch: ["#ffffff", "#141414", "#d0122f"] },
  { id: "night-shift", label: "Night shift", note: "Same sheet, lab lights off.", swatch: ["#111315", "#eeede8", "#ff5d6c"] },
  { id: "blueprint", label: "Blueprint", note: "Drafted in white on blue.", swatch: ["#0f3a8c", "#f3f7ff", "#ffd84d"] },
];

export const defaultTheme = themes[0].id;
