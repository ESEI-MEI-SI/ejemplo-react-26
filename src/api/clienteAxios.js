import axios from "axios";

const clienteAxios = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000
});

export default clienteAxios;
