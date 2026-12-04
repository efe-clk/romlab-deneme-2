/**
 * Tema yönetimi: system | light | dark.
 * Seçim localStorage'da tutulur; "system" seçiliyken işletim sistemi değişimini izler.
 * İlk boyamadan önce çalışan küçük kopyası Base.astro içinde satır içi (is:inline) durur.
 */

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "romlab-theme";
const media = window.matchMedia("(prefers-color-scheme: dark)");

export function getChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function resolved(choice: ThemeChoice): "light" | "dark" {
  return choice === "system" ? (media.matches ? "dark" : "light") : choice;
}

export function applyTheme(choice: ThemeChoice = getChoice()): void {
  const root = document.documentElement;
  root.dataset.theme = resolved(choice);
  root.dataset.themeChoice = choice;
  document.dispatchEvent(new CustomEvent("rom:theme", { detail: root.dataset.theme }));
}

export function setChoice(choice: ThemeChoice): void {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    /* gizli sekme */
  }
  const swap = () => applyTheme(choice);
  // Tema değişimi de View Transition ile yumuşak geçsin
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(swap);
  } else swap();
}

media.addEventListener("change", () => {
  if (getChoice() === "system") applyTheme("system");
});
