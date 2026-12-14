import { Routes, Route } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import PaginaInicio from "./componentes/PaginaInicio.jsx";
import ContadorClase from "./componentes/ContadorClase.jsx";
import ContadorFuncion from "./componentes/ContadorFuncion.jsx";
import PostListado from "./componentes/post/PostListado.jsx";
import PostDetalle from "./componentes/post/PostDetalle.jsx";
 
export default function App() {
  const items = [
    { label: "Inicio", icon: "pi pi-home", url: "/" },
    { label: "Contador (clase)", icon: "pi pi-plus-circle", url: "/contador-clase" },
    { label: "Contador (función)", icon: "pi pi-plus-circle", url: "/contador-funcion" },
    { label: "Posts (API)", icon: "pi pi-list", url: "/posts" }
  ];

  const start = <span className="font-bold">Ejemplo React + Vite + PrimeReact</span>;

  return (
    <div className="min-h-screen flex flex-column">
      <Menubar model={items} start={start} />

      <main className="p-4">
        <Routes>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/contador-clase" element={<ContadorClase />} />
          <Route path="/contador-funcion" element={<ContadorFuncion />} />
          {/* Lista de posts */}
          <Route path="/posts" element={<PostListado />} />

          {/* Detalle de un post concreto */}
          <Route path="/posts/:id" element={<PostDetalle />} />
       </Routes>
      </main>
    </div>
  );
}
