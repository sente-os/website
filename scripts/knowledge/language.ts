/** The language of a program that does not name it, or nothing for what is no program. */
export function language(code: string) {
  if (/^\s*#\s?(include|define|ifdef|ifndef)|[;{]\s*$|\/\/ |\/\*/m.test(code)) return "cpp";
  return /^\s*(do|then|fi)$|^#!\/bin\/(ba)?sh/m.test(code) ? "sh" : "";
}
