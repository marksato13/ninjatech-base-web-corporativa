# Tipo A · Web corporativa y landing page

Repositorio **base** de NinjaTech. Se clona para arrancar un proyecto de cliente
de este tipo, en vez de empezar de cero.

**Finalidad:** Presencia, posicionamiento, velocidad y captacion de contactos.

---

## Cuando NO usar esto

Si alguien tiene que iniciar sesion y ver LO SUYO, esto no sirve: eso es un portal de cliente (tipo C).

El arbol de decision completo, para clasificar lo que pide un cliente en treinta
segundos:
https://github.com/marksato13/ninjatech-arquitectura/blob/main/02-ARQUITECTURAS/README.md

---

## Arquitectura

JAMstack con generacion estatica. Las paginas se pre-renderizan a HTML y se sirven desde una red de distribucion. No hay servidor que mantener ni que se caiga.

| | |
|---|---|
| **Stack** | Next.js con exportacion estatica, o Astro |
| **Base de datos** | Ninguna. El contenido vive en JSON o Markdown versionado. |

Detalle completo del tipo A:
https://github.com/marksato13/ninjatech-arquitectura/blob/main/02-ARQUITECTURAS/

---

## Reglas de oro

- No construyas un panel de administracion si el contenido cambia dos veces al ano. Editar un JSON versionado es mas rapido, mas barato y no se hackea.
- Si el cliente va a editar contenido cada semana, esto ya no es tipo A: es tipo B.
- El rendimiento ES la funcionalidad. Una corporativa lenta no cumple su unico proposito.

---

## Extras propios de este tipo

| Extra | Por que |
|---|---|
| **SEO y metadatos** | Sitemap automatico, OpenGraph, datos estructurados de organizacion local. Es el unico motivo por el que el cliente paga. |
| **Analitica** | Integracion limpia, cargada despues del contenido. Nunca bloqueando el render. |
| **Formularios por webhook** | El formulario va directo al correo o a una herramienta externa. NO se monta una base de datos para guardar diez mensajes al mes. |

---

## Estructura

Cada carpeta lleva su propio `LEEME.md` explicando que va dentro.

```
contenido                    Todo lo que el sitio DICE. Validado con esquema: un contenido incompleto rompe el build, no la presentacion ante el cliente.
componentes/ui               Atomos y moleculas (Atomic Design, Brad Frost): boton, campo, etiqueta, tarjeta.
componentes/secciones        Organismos: portada, servicios, preguntas, llamada a la accion.
lib                          seo.ts (sitemap, OpenGraph, datos estructurados), analitica.ts (carga diferida, tras consentimiento), formularios.ts (envio por webhook).
schemas                      Esquemas Zod del contenido. La frontera entre la plantilla y el cliente.
utils                        Formato de fecha y moneda, validacion de RUC y DNI.
publico                      Imagenes y archivos estaticos. Con dimensiones declaradas, siempre.

docs/                        Arquitectura, base de datos e instalacion
tests/                       Unitarias, integracion y extremo a extremo
.github/workflows/           CI
```

---

## Arranque

Requisitos: Node 24+ y pnpm 11+.

```bash
pnpm install
pnpm dev          # desarrollo en http://localhost:3000
pnpm build        # exporta el sitio estático a out/
```

Para un cliente nuevo se edita `contenido/sitio.json`. Si hace falta tocar un
`.tsx`, la base tiene un hueco y se arregla aquí, no en la copia del cliente.

| Ya funciona | Pendiente |
|---|---|
| Contenido validado con Zod en el build (`schemas/sitio.ts`) | Tokens y componentes compartidos de la Forja (`paquetes/` aún no existe) |
| Anclas únicas aunque se repita un tipo de sección (`lib/anclas.ts`) | `lib/analitica.ts`, carga tras consentimiento |
| Enlaces de navegación, pie y botones comprobados en el build | `lib/formularios.ts`, envío por webhook |
| Sitemap, robots y datos estructurados de organización | Dirección visual (T-01) |
| RUC, DNI, soles en céntimos y fecha en hora de Lima, con pruebas | Pruebas de extremo a extremo |

---

## Lo que lleva esto sin excepcion

Sea cual sea el tipo, aplican las capas base y la ingenieria transversal:

| | |
|---|---|
| Capas base | https://github.com/marksato13/ninjatech-arquitectura/blob/main/03-CAPAS-BASE.md |
| Ingenieria transversal | https://github.com/marksato13/ninjatech-arquitectura/blob/main/04-INGENIERIA-TRANSVERSAL.md |
| Estandares y sus fuentes | https://github.com/marksato13/ninjatech-arquitectura/blob/main/01-ESTANDARES.md |

Tres que se olvidan siempre y cuestan caro:

- **Estados vacio, cargando y error** en toda vista que muestre datos. Disenar
  solo el caso ideal lleno de datos produce una pantalla que se ve bien en
  captura y falla el primer dia real.
- **El dinero nunca en coma flotante.** DECIMAL exacto o centimos enteros.
- **Las fechas en UTC** en la base, convertidas a America/Lima solo al mostrar.

---

## Estado

**Base recien creada.** Estructura y documentacion, sin codigo todavia.

El sistema de diseno compartido (tokens y componentes) vive en la Forja:
https://github.com/marksato13/ninjatech-forja