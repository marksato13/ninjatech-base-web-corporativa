import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/cargar";
import { rutasPublicas } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return rutasPublicas(sitio).map((ruta) => ({ url: new URL(ruta, sitio.seo.url).toString() }));
}
