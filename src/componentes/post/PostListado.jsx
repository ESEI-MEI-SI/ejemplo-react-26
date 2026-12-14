import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { Button } from "primereact/button";
import { obtenerPosts } from "../../api/servicioPosts";

export default function PostListado() {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelado = false;

    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const datos = await obtenerPosts();
        if (!cancelado) {
          setPosts(datos);
        }
      } catch (e) {
        if (!cancelado) {
          setError("Error al cargar los posts");
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    }

    cargar();

    return () => {
      cancelado = true;
    };
  }, []);

  const irADetalle = (rowData) => {
    navigate(`/posts/${rowData.id}`);
  };

  const accionesTemplate = (rowData) => (
    <Button
      label="Detalle"
      icon="pi pi-search"
      size="small"
      onClick={() => irADetalle(rowData)}
    />
  );

  return (
    <Card title="Posts desde JSONPlaceholder">
      {cargando && (
        <div className="flex justify-content-center my-4">
          <ProgressSpinner />
        </div>
      )}

      {error && (
        <div className="my-3">
          <Message severity="error" text={error} />
        </div>
      )}

      {!cargando && !error && (
        <DataTable
          value={posts}
          paginator
          rows={10}
          tableStyle={{ minWidth: "50rem" }}
        >
          <Column field="id" header="ID" style={{ width: "4rem" }} />
          <Column field="userId" header="ID Usuario" style={{ width: "6rem" }} />
          <Column field="title" header="Título" />
          <Column
            header="Acciones"
            body={accionesTemplate}
            style={{ width: "8rem", textAlign: "center" }}
          />
        </DataTable>
      )}
    </Card>
  );
}
