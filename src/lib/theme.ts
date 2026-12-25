import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

const readIsDark = () => document.documentElement.classList.contains("dark");

export const useIsDark = () => useSyncExternalStore(subscribe, readIsDark, () => false);

// Light is the default. Dark applies only after the visitor chooses it, and the choice is saved.
export function toggleTheme() {
  const nextIsDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  } catch {
    // Storage can be unavailable. The theme still applies for this page view.
  }
}
