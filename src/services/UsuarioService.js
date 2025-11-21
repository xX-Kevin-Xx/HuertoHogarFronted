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
  const response = await api.post("/auth/login", {
    correo,
    password,
  });

  localStorage.setItem("token", response.data.token);

  localStorage.setItem("user", JSON.stringify({
    nombre: response.data.nombre,
    correo: response.data.correo,
    rol: response.data.rol
  }));

  return response;
};

const register = (usuario) => {
  return api.post("/auth/register", {
    nombre: usuario.nombre,
    correo: usuario.correo,
    password: usuario.password,
    telefono: usuario.telefono,
    direccion: usuario.direccion,
    rol: "USER",
  });
};

const getUsuarios = () => {
  return api.get("/api/usuarios");
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export default {
  login,
  register,
  getUsuarios,
  logout,
};
