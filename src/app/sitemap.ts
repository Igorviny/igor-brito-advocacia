import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://igor-brito-advocacia.vercel.app";
  return ["", "/direito-contratual", "/responsabilidade-civil", "/familia-e-sucessoes", "/artigos", "/artigos/superendividamento-direitos-consumidor-2026", "/divorcio-e-partilha", "/privacidade"].map(path => ({ url: base + path }));
}
