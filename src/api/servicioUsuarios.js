import clienteAxios from "./clienteAxios";

export async function obtenerUsuarioPorId(idUsuario) {
  const respuesta = await clienteAxios.get(`/users/${idUsuario}`);
  return respuesta.data; // objeto usuario
}