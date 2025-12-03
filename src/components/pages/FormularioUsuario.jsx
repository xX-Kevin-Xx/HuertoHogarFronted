import React, { useState } from "react";
import UsuarioService from "../../services/UsuarioService";
import "./FormularioProducto.css";

const FormularioUsuario = ({ usuario, onSuccess }) => {
  const [formData, setFormData] = useState({
    nombre: usuario?.nombre || "",
    correo: usuario?.correo || "",
    telefono: usuario?.telefono || "",
    direccion: usuario?.direccion || "",
    rol: usuario?.rol || "USER"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await UsuarioService.updateUsuario(usuario.id, formData);
      alert("Usuario actualizado correctamente");
      onSuccess();
    } catch (error) {
      console.error("Error actualizando usuario:", error);
      alert("No se pudo actualizar el usuario.");
    }
  };

  return (
    <div className="formulario-container">
      <h2>✏ Editar Usuario</h2>

      <form onSubmit={handleSubmit} className="formulario-producto">

        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
        />

        <label>Correo (solo lectura):</label>
        <input
          type="text"
          name="correo"
          value={formData.correo}
          disabled
        />

        <label>Teléfono:</label>
        <input
          type="text"
          name="telefono"
          value={formData.telefono}
          onChange={handleChange}
        />

        <label>Dirección:</label>
        <input
          type="text"
          name="direccion"
          value={formData.direccion}
          onChange={handleChange}
        />

        <label>Rol:</label>
        <select
          name="rol"
          value={formData.rol}
          onChange={handleChange}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit" className="btn-save">
          Guardar Cambios
        </button>

        <button type="button" className="btn-cancel" onClick={onSuccess}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default FormularioUsuario;
