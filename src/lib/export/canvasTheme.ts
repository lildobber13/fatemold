export type CanvasTheme = {
  primary: string;
  mutedForeground: string;
  foreground: string;
  card: string;
  border: string;
};

const readCssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const hslVar = (name: string, fallback: string) => {
  const raw = readCssVar(name);
  return raw ? `hsl(${raw})` : fallback;
};

/**
 * Reads the app's semantic color tokens and converts them to CSS colors
 * usable for canvas fills/strokes.
 */
export const getCanvasTheme = (): CanvasTheme => {
  return {
    primary: hslVar("--primary", "hsl(24.6 95% 53.1%)"),
    mutedForeground: hslVar("--muted-foreground", "hsl(24 5.4% 63.9%)"),
    foreground: hslVar("--foreground", "hsl(60 9.1% 97.8%)"),
    card: hslVar("--card", "hsl(20 14.3% 4.1%)"),
    border: hslVar("--border", "hsl(24 5.7% 82.9%)"),
  };
};
