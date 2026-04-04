/** URL for a file in `public/` — respects `vite.config` `base` via `import.meta.env.BASE_URL`. */
export function publicAsset(path: string): string {
  const p = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${p}`;
}
