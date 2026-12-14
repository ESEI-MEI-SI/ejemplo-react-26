import { Card } from "primereact/card";

export default function PaginaInicio() {
  return (
    <Card title="Bienvenido">
      <p>
        Este es un proyecto de ejemplo creado con Vite que muestra:
      </p>
      <ul className="mt-2">
        <li>Uso de React Router para la navegación entre rutas.</li>
        <li>Un contador implementado como <strong>clase</strong>.</li>
        <li>Un contador implementado como <strong>función con hooks</strong>.</li>
        <li>Acceso a una API REST pública (JSONPlaceholder) con Axios.</li>
        <li>Componentes de interfaz de usuario de PrimeReact.</li>
      </ul>
      <p className="mt-3">
        Repositorio en GitHub:{" "}
        <a 
          href="https://github.com/ESEI-MEI-SI/ejemplo-react-25" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary"
        >
          https://github.com/ESEI-MEI-SI/ejemplo-react-25
        </a>
      </p>
    </Card>
  );
}
