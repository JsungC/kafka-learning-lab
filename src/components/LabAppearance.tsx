import { useEffect, useState, type ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { kafkaReadingTheme } from "../themes/kafka-reading.js";
import "../themes/reading.css";
import { themes } from "../astryx-themes";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
// Keep the existing saved/system preference as the single source of appearance.
function isChapterRoute() {
  return /^#\/chapter\/[1-4]$/.test(window.location.hash);
}

export function LabAppearance({ children }: { children: ReactNode }) {
  const [chapter, setChapter] = useState(isChapterRoute);
  useEffect(() => {
    const syncRoute = () => setChapter(isChapterRoute());
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);
  const [mode, setMode] = useState<"light" | "dark">(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  useEffect(() => {
    const sync = () => {
      const value = document.documentElement.dataset.theme;
      if (value === "light" || value === "dark") setMode(value);
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <Theme theme={chapter ? kafkaReadingTheme : themes.neutral} mode={mode}>
      {children}
    </Theme>
  );
}
