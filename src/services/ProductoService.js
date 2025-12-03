import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/productos"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const ProductoService = {
  getAll: () => api.get(""),

  getByCategoria: (categoria) => api.get(`/categoria/${categoria}`),

  getById: (id) => api.get(`/${id}`),
  create: (producto) => api.post("", producto),
  update: (id, producto) => api.put(`/${id}`, producto),
  delete: (id) => api.delete(`/${id}`)
};

export default ProductoService;
