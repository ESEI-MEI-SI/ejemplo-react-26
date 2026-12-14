
import clienteAxios from "./clienteAxios";

export async function obtenerPosts() {
  const respuesta = await clienteAxios.get("/posts");
  return respuesta.data;
}
  
export async function obtenerPostPorId(id) {
  const respuesta = await clienteAxios.get(`/posts/${id}`);
  return respuesta.data;
}