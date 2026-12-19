import type { Sitio } from "@/schemas/sitio";

/**
 * Datos estructurados de organización (schema.org) para buscadores.
 * Solo se publica lo que el contenido declara: ningún campo se inventa.
 */
export function datosEstructurados(sitio: Sitio): Record<string, unknown> {
  const { marca, contacto, seo, pie } = sitio;
  const datos: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: marca.nombre,
    description: seo.descripcion,
    url: seo.url,
    email: contacto.correo,
  };
  if (pie.razonSocial) datos.legalName = pie.razonSocial;
  if (contacto.telefono) datos.telephone = contacto.telefono;
  if (contacto.identificacionFiscal) datos.taxID = contacto.identificacionFiscal;
  if (marca.logotipo) datos.logo = new URL(marca.logotipo, seo.url).toString();
  if (contacto.ciudad || contacto.direccion) {
    datos.address = {
      "@type": "PostalAddress",
      ...(contacto.direccion && { streetAddress: contacto.direccion }),
      ...(contacto.ciudad && { addressLocality: contacto.ciudad }),
    };
  }
  if (pie.redes.length > 0) datos.sameAs = pie.redes.map((r) => r.url);
  return datos;
}

/** Rutas públicas del sitio, para el sitemap. */
export function rutasPublicas(sitio: Sitio): string[] {
  return ["/", ...sitio.paginas.map((p) => p.ruta)];
}
