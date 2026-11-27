/**
 * Selects a localized string for "mr" (Marathi), "hi" (Hindi), or "en" (English).
 */
export function pickLang(lang, { mr, hi, en }) {
  if (lang === "mr") return mr ?? en;
  if (lang === "hi") return hi ?? en;
  return en;
}
