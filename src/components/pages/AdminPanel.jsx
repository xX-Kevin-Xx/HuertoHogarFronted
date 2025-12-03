import React, { useEffect, useState } from "react";
import UsuarioService from "../../services/UsuarioService";
import ProductoService from "../../services/ProductoService";
import FormularioProducto from "./FormularioProducto";
import FormularioUsuario from "./FormularioUsuario";
import "./AdminPanel.css";

const AdminPanel = ({ onBackToHome, onLogout }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [productos, setProductos] = useState([]);
  const [view, setView] = useState("usuarios");
  const [loading, setLoading] = useState(true);

  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  useEffect(() => {
    cargarUsuarios();
    cargarProductos();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const response = await UsuarioService.getUsuarios();
      setUsuarios(response.data);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    }
  };

  const cargarProductos = async () => {
    try {
      const response = await ProductoService.getAll();
      setProductos(response.data);
    } catch (error) {
      console.error("Error cargando productos:", error);
    } finally {
      setLoading(false);
    }
  };

  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

    try {
      await UsuarioService.deleteUsuario(id);
      cargarUsuarios();
    } catch (error) {
      console.error("Error eliminando usuario:", error);
      alert("No se pudo eliminar el usuario.");
    }
  };

  const editarUsuario = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setView("editarUsuario");
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
      await ProductoService.delete(id);
      cargarProductos();
    } catch (error) {
      console.error("Error eliminando producto:", error);
      alert("No se pudo eliminar el producto.");
    }
  };

  const editarProducto = (producto) => {
    setProductoSeleccionado(producto);
    setView("editarProducto");
  };

  if (view === "crearProducto") {
    return (
      <FormularioProducto
        onSuccess={() => {
          cargarProductos();
          setView("productos");
        }}
      />
    );
  }

  if (view === "editarProducto") {
    return (
      <FormularioProducto
        producto={productoSeleccionado}
        onSuccess={() => {
          cargarProductos();
          setView("productos");
        }}
      />
    );
  }

  if (view === "editarUsuario") {
    return (
      <FormularioUsuario
        usuario={usuarioSeleccionado}
        onSuccess={() => {
          cargarUsuarios();
          setView("usuarios");
        }}
      />
    );
  }

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>🌿 Panel de Administración</h1>
        <div className="admin-actions">
          <button onClick={onBackToHome}>🏠 Volver al Inicio</button>
          <button onClick={onLogout}>🚪 Cerrar Sesión</button>
        </div>
      </header>

      <div className="admin-tabs">
        <button
          className={view === "usuarios" ? "active" : ""}
          onClick={() => setView("usuarios")}
        >
          👥 Usuarios
        </button>
        <button
          className={view === "productos" ? "active" : ""}
          onClick={() => setView("productos")}
        >
          🛒 Productos
        </button>
      </div>

      {loading ? (
        <p>Cargando datos...</p>
      ) : view === "usuarios" ? (
        <section className="usuarios-section">
          <h2>👥 Usuarios registrados</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td>{u.rol}</td>
                  <td>
                    <button className="btn-editar" onClick={() => editarUsuario(u)}>✏ Editar</button>
                    <button className="btn-eliminar" onClick={() => eliminarUsuario(u.id)}>🗑 Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <section className="productos-section">
          <h2>🛒 Productos actuales</h2>

          <button
            className="add-btn"
            onClick={() => {
              setProductoSeleccionado(null);
              setView("crearProducto");
            }}
          >
            ➕ Crear Producto
          </button>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria}</td>
                  <td>${p.precio.toLocaleString()} CLP</td>
                  <td>{p.stock}</td>
                  <td>
                    <button className="btn-editar" onClick={() => editarProducto(p)}>✏ Editar</button>
                    <button className="btn-eliminar" onClick={() => eliminarProducto(p.id)}>🗑 Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
};

export default AdminPanel;
