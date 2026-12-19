import { Acciones } from "@/componentes/ui/Acciones";
import type { SeccionSitio } from "@/schemas/sitio";

type Props = { seccion: SeccionSitio; ancla: string; esPrimera: boolean };

/**
 * Pinta una sección de la portada según su tipo.
 * El ancla llega calculada (lib/anclas.ts): nunca se repite un id en la página.
 */
export function Seccion({ seccion, ancla, esPrimera }: Props) {
  // Un solo h1 por página: lo lleva la primera sección.
  const Titulo = esPrimera ? "h1" : "h2";

  switch (seccion.tipo) {
    case "portada":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titular}</Titulo>
          <p>{seccion.entrada}</p>
          <Acciones acciones={seccion.acciones} />
        </section>
      );

    case "servicios":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titulo}</Titulo>
          {seccion.introduccion && <p>{seccion.introduccion}</p>}
          <ul>
            {seccion.elementos.map((servicio) => (
              <li key={servicio.titulo}>
                <h3>{servicio.ruta ? <a href={servicio.ruta}>{servicio.titulo}</a> : servicio.titulo}</h3>
                <p>{servicio.descripcion}</p>
              </li>
            ))}
          </ul>
        </section>
      );

    case "cifras":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titulo}</Titulo>
          <dl>
            {seccion.elementos.map((cifra) => (
              <div key={cifra.etiqueta}>
                <dt>{cifra.etiqueta}</dt>
                <dd>
                  {cifra.valor} <small>Fuente: {cifra.fuente}</small>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      );

    case "testimonios":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titulo}</Titulo>
          {seccion.elementos.map((testimonio) => (
            <figure key={testimonio.persona}>
              <blockquote>
                <p>{testimonio.cita}</p>
              </blockquote>
              <figcaption>
                {testimonio.persona}, {testimonio.cargo} · {testimonio.empresa}
              </figcaption>
            </figure>
          ))}
        </section>
      );

    case "preguntas":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titulo}</Titulo>
          {seccion.elementos.map((elemento) => (
            <details key={elemento.pregunta}>
              <summary>{elemento.pregunta}</summary>
              <p>{elemento.respuesta}</p>
            </details>
          ))}
        </section>
      );

    case "texto":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titulo}</Titulo>
          {seccion.cuerpo.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </section>
      );

    case "llamada":
      return (
        <section id={ancla}>
          <Titulo>{seccion.titular}</Titulo>
          {seccion.entrada && <p>{seccion.entrada}</p>}
          <Acciones acciones={seccion.acciones} />
        </section>
      );
  }
}
