import { Seccion } from "@/componentes/secciones/Seccion";
import { anclasPortada, sitio } from "@/contenido/cargar";

/** Portada. El orden de las secciones lo decide `contenido/sitio.json`. */
export default function Portada() {
  return (
    <>
      {sitio.portada.map((seccion, indice) => (
        <Seccion key={anclasPortada[indice]} seccion={seccion} ancla={anclasPortada[indice]!} esPrimera={indice === 0} />
      ))}
    </>
  );
}
