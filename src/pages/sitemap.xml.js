// Every page in this folder, so that a new one is in the sitemap by itself.
const files = Object.keys(import.meta.glob("./**/*.{astro,md}"));

export function GET({ site }) {
  const urls = files
    .map((file) => file.replace(/^\.\//, "").replace(/\.(astro|md)$/, ""))
    .filter((path) => path !== "404")
    .map((path) => new URL(path === "index" ? "/" : `/${path}/`, site).href)
    .sort();
  const body = urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
