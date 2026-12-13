import { defineConfig, type Plugin } from "vite";
import fs from "fs";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { landings } from "./src/data/landing";

/**
 * Link previews (WhatsApp, Instagram, LinkedIn) read plain HTML and need full image URLs.
 * After a build this writes for/<slug>/index.html with each page's own title, text and image.
 */
function linkPreviews(): Plugin {
  // Vercel sets this while building; elsewhere image paths stay relative.
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = host ? `https://${host}` : "";
  let outDir = "dist";
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "link-previews",
    apply: "build",
    configResolved: (c) => {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const index = path.join(outDir, "index.html");
      if (!fs.existsSync(index)) return;
      const base = fs.readFileSync(index, "utf8");
      const meta = (html: string, key: string, value: string) =>
        html.replace(new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*`), (_, start) => start + esc(value));
      const image = (html: string, file: string) =>
        meta(meta(html, "og:image", site + file), "twitter:image", site + file);

      fs.writeFileSync(index, image(base, "/og/home.jpg"));
      for (const l of landings) {
        let html = base.replace(/<title>[^<]*/, `<title>${esc(l.metaTitle)}`);
        for (const k of ["title", "og:title", "twitter:title"]) html = meta(html, k, l.metaTitle);
        for (const k of ["description", "og:description", "twitter:description"]) html = meta(html, k, l.metaDescription);
        const dir = path.join(outDir, "for", l.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), image(html, `/og/${l.slug}.jpg`));
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    middlewareMode: false,
  },
  plugins: [
    react(),
    linkPreviews(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  preview: {
    port: 8080,
  },
}));
