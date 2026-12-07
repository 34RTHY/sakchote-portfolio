/**
 * Persona themes. Each one re-skins the whole document through CSS variables
 * defined under [data-theme="<id>"] in app/globals.css. To add a persona, add an
 * entry here and a matching block of variables there.
 */
export interface Theme {
  id: string;
  label: string;
  note: string;
}

export const themes: Theme[] = [
  { id: "datasheet", label: "Datasheet", note: "The printed spec sheet." },
  { id: "night-shift", label: "Night shift", note: "Same sheet, lab lights off." },
];

export const defaultTheme = themes[0].id;
