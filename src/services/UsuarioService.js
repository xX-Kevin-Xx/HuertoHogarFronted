import axios from "axios";

const API_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (!config.url.includes("/auth")) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

const login = async (correo, password) => {
  return api.post("/auth/login", { correo, password });
};

const register = (usuario) => {
  return api.post("/auth/register", usuario);
};

const getUsuarios = () => {
  return api.get("/api/usuarios");
};

const updateUsuario = (id, usuario) => {
  return api.put(`/api/usuarios/${id}`, usuario);
};

const deleteUsuario = (id) => {
  return api.delete(`/api/usuarios/${id}`);
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export default {
  login,
  register,
  getUsuarios,
  updateUsuario,   
  deleteUsuario,   
  logout,
};
