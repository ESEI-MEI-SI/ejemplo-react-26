import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { Button } from "primereact/button";
import { obtenerPostPorId } from "../../api/servicioPosts";
import { obtenerUsuarioPorId } from "../../api/servicioUsuarios";

export default function PostDetalle() {
  const { id } = useParams();           // id del post desde la URL
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [cargandoPost, setCargandoPost] = useState(true);
  const [cargandoUsuario, setCargandoUsuario] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelado = false;

    async function cargarPostYUsuario() {
      setCargandoPost(true);
      setError(null);
      try {
        // 1) Cargar post
        const datosPost = await obtenerPostPorId(id);
        if (cancelado) return;
        setPost(datosPost);

        // 2) Cargar usuario asociado
        setCargandoUsuario(true);
        const datosUsuario = await obtenerUsuarioPorId(datosPost.userId);
        if (cancelado) return;
        setUsuario(datosUsuario);
      } catch (e) {
        if (!cancelado) {
          setError("Error al cargar el detalle del post");
        }
      } finally {
        if (!cancelado) {
          setCargandoPost(false);
          setCargandoUsuario(false);
        }
      }
    }

    cargarPostYUsuario();

    return () => {
      cancelado = true;
    };
  }, [id]);

  const volverALista = () => {
    navigate("/posts");
  };

  const estaCargando = cargandoPost || cargandoUsuario;

  return (
    <Card title={post ? `Detalle del Post #${post.id}` : "Detalle de Post"}>
      {estaCargando && (
        <div className="flex justify-content-center my-4">
          <ProgressSpinner />
        </div>
      )}

      {error && (
        <div className="my-3">
          <Message severity="error" text={error} />
        </div>
      )}

      {!estaCargando && !error && post && (
        <>
          <h3 className="mb-2">{post.title}</h3>
          <p className="mb-4">{post.body}</p>

          <h4 className="mb-2">Usuario que lo creó</h4>

          {usuario ? (
            <div className="mb-4">
              <p>
                <strong>Nombre:</strong> {usuario.name}
              </p>
              <p>
                <strong>Usuario:</strong> {usuario.username}
              </p>
              <p>
                <strong>Email:</strong> {usuario.email}
              </p>
              <p>
                <strong>Ciudad:</strong> {usuario.address?.city}
              </p>
              <p>
                <strong>Compañía:</strong> {usuario.company?.name}
              </p>
            </div>
          ) : (
            <Message
              severity="warn"
              text="No se han podido cargar los datos del usuario."
            />
          )}
        </>
      )}

      <Button
        label="Volver a la lista"
        icon="pi pi-arrow-left"
        severity="secondary"
        onClick={volverALista}
      />
    </Card>
  );
}
