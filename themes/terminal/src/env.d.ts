/// <reference types="astro/client" />

interface Window {
  toggleTheme?: (e?: MouseEvent) => void;
  openSearch?: (prefix?: string) => void;
}
