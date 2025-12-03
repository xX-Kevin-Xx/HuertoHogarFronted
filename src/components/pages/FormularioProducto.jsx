import React, { useState } from "react";
import ProductoService from "../../services/ProductoService";
import "./FormularioProducto.css";

const FormularioProducto = ({ producto = null, onSuccess }) => {
  const [formData, setFormData] = useState({
    nombre: producto?.nombre || "",
    descripcion: producto?.descripcion || "",
    precio: producto?.precio || "",
    categoria: producto?.categoria || "",
    stock: producto?.stock || "",
    imagenUrl: producto?.imagenUrl || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = { ...formData };
    delete dataToSend.id; 

    console.log("DATOS ENVIADOS:", dataToSend);

    const data = {
      ...formData,
      precio: Number(formData.precio),
      stock: Number(formData.stock)
    };

    try {
      if (producto) {
        await ProductoService.update(producto.id, data);
        alert("Producto actualizado correctamente");
      } else {
        await ProductoService.create(dataToSend);
        alert("Producto creado correctamente");
      }

      onSuccess();
    } catch (error) {
      console.error("Error guardando producto:", error);
      alert("Hubo un problema al guardar el producto");
    }
  };

  return (
    <div className="formulario-container">
      <h2>{producto ? "✏ Editar Producto" : "➕ Crear Producto"}</h2>

      <form onSubmit={handleSubmit} className="formulario-producto">
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
        />

        <label>Descripción:</label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          required
        />

        <label>Precio (CLP):</label>
        <input
          type="number"
          name="precio"
          value={formData.precio}
          onChange={handleChange}
          required
        />

        <label>Categoría:</label>
        <select
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione una categoría</option>
          <option value="Frutas Frescas">Frutas Frescas</option>
          <option value="Verduras Orgánicas">Verduras Orgánicas</option>
          <option value="Productos Orgánicos">Productos Orgánicos</option>
          <option value="Productos Lácteos">Productos Lácteos</option>
        </select>

        <label>Stock:</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        <label>Imagen URL:</label>
        <input
          type="text"
          name="imagenUrl"
          value={formData.imagenUrl}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-save">
          {producto ? "Guardar Cambios" : "Crear Producto"}
        </button>

        <button type="button" className="btn-cancel" onClick={onSuccess}>
          Cancelar
        </button>
      </form>

      {formData.imagenUrl && (
        <div className="preview-img">
          <p>Vista previa:</p>
          <img src={formData.imagenUrl} alt="Vista previa" />
        </div>
      )}
    </div>
  );
};

export default FormularioProducto;
