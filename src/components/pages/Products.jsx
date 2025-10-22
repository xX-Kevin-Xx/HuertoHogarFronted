import React from "react"
import { useState, useEffect } from 'react';
import './Products.css';

// Importa las imágenes
import manzanaFuji from '../../assets/images/Productos/manzana fuji.webp';
import naranjaValencia from '../../assets/images/Productos/naranja valencia.jpg';
import zanahorias from '../../assets/images/Productos/zanahorias.webp';
import frutasFrescas from '../../assets/images/Categorias/frutas frescas.png';
import verdurasOrganicas from '../../assets/images/Categorias/verduras organicas.png';
import productoOrganico from '../../assets/images/Categorias/producto organico.jpg';
import lacteos from '../../assets/images/Categorias/lacteos.avif';
import PlatanoCavendish from '../../assets/images/Productos/Platanos Cavendish.jpg';
import EspinacasFrescas from '../../assets/images/Productos/Espinacas Frescas.webp';
import PimientoTricolor from '../../assets/images/Productos/Pimiento Tricolor.webp';
import Miel from '../../assets/images/Productos/Miel.jpg';
import Quinoa from '../../assets/images/Productos/Quinoa.jpg';
import Mantequilla from '../../assets/images/Productos/mantequilla.jpg';

// Base de datos OFICIAL de HuertoHogar
const productsData = [
  {
    id: 'FR001',
    name: 'Manzanas Fuji',
    category: 'Frutas Frescas',
    price: 1200,
    unit: 'kg',
    description: 'Crujientes y dulces, cultivadas en El Manzano Región de O\'Higgins. Perfectas para niños y adultos.',
    origin: 'El Manzano, O\'Higgins',
    availability: true,
    image: manzanaFuji
  },
  {
    id: 'FR002',
    name: 'Naranjas Valencia',
    category: 'Frutas Frescas',
    price: 1000,
    unit: 'kg',
    description: 'Jugosas y ricas en vitamina C, ideales para hacer jugo o para consumo inmediato.',
    origin: 'Quillota, Valparaíso',
    availability: true,
    image: naranjaValencia
  },
  {
    id: 'FR003',
    name: 'Plátanos Cavendish',
    category: 'Frutas Frescas',
    price: 1500,
    unit: 'kg',
    description: 'Dulces y cremosos, perfectos para postres y batidos. Ideal para deportistas.',
    origin: 'Importado de Ecuador',
    availability: true,
    image: PlatanoCavendish
  },
  {
    id: 'VR001',
    name: 'Zanahorias Orgánicas',
    category: 'Verduras Orgánicas',
    price: 900,
    unit: 'kg',
    description: 'Cultivadas sin pesticidas en Melipilla. Excelente fuente de vitamina A y fibra.',
    origin: 'Melipilla, Región Metropolitana',
    availability: true,
    image: zanahorias
  },
  {
    id: 'VR002',
    name: 'Espinacas Frescas',
    category: 'Verduras Orgánicas',
    price: 1100,
    unit: 'atado',
    description: 'Espinacas frescas ricas en hierro y vitaminas. Perfectas para ensaladas y batidos verdes.',
    origin: 'Paine, Región Metropolitana',
    availability: true,
    image: EspinacasFrescas
  },
  {
    id: 'VR003',
    name: 'Pimientos Tricolores',
    category: 'Verduras Orgánicas',
    price: 1800,
    unit: 'kg',
    description: 'Mezcla de pimientos rojos, amarillos y verdes. Ideales para salteados y ensaladas.',
    origin: 'Quillota, Valparaíso',
    availability: false,
    image: PimientoTricolor
  },
  {
    id: 'PO001',
    name: 'Miel Orgánica',
    category: 'Productos Orgánicos',
    price: 3500,
    unit: '500g',
    description: 'Miel pura de abejas criadas en entorno natural. Endulzante natural sin procesar.',
    origin: 'Curicó, Maule',
    availability: true,
    image: Miel
  },
  {
    id: 'PO003',
    name: 'Quinua Orgánica',
    category: 'Productos Orgánicos',
    price: 2800,
    unit: '500g',
    description: 'Quinua orgánica de alta calidad. Rico en proteínas y perfecto para dietas saludables.',
    origin: 'Altipiano, Norte de Chile',
    availability: true,
    image: Quinoa
  },
  {
    id: 'PL001',
    name: 'Leche Entera',
    category: 'Productos Lácteos',
    price: 1200,
    unit: 'litro',
    description: 'Leche entera fresca de vacas criadas en praderas naturales. Pasteurizada y nutritiva.',
    origin: 'Granja local, Melipilla',
    availability: true,
    image: lacteos
  },
  {
    id: 'PL002',
    name: 'Mantequilla con Sal',
    category: 'Productos Lácteos',
    price: 2200,
    unit: '250g',
    description: 'Mantequilla cremosa con sal, perfecta para pan tostado y cocina.',
    origin: 'Granja local, Melipilla',
    availability: true,
    image: Mantequilla
  }
];

const Products = ({ onBackToHome, onAddToCart, initialCategory, onOpenCart, cartItemsCount, onOpenReviews }) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filterProducts = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts = productsData.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="products-page">
      <header>
        <div className="container">
          <div className="header-top">
            <nav>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); onBackToHome(); }}>Inicio</a></li>
                <li><a href="#" className="active">Productos</a></li>
                <li
                  className="cart-icon"
                  onClick={onOpenCart}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="fas fa-shopping-cart"></i>
                  <span className="cart-count">{cartItemsCount}</span>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Barra de búsqueda y filtros */}
      <section className="filters-container container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="category-filters">
          {['Todos', 'Frutas Frescas', 'Verduras Orgánicas', 'Productos Orgánicos', 'Productos Lácteos'].map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => filterProducts(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Catálogo completo de productos */}
      <section className="products-catalog container">
        <h2 className="section-title">
          {selectedCategory === 'Todos' ? 'Todos Nuestros Productos' : `Productos: ${selectedCategory}`}
          <span className="product-count">({filteredProducts.length} productos)</span>
        </h2>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div
                className="product-img"
                style={{ backgroundImage: `url(${product.image})` }}
              ></div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-meta">
                  <span className="product-price">${product.price.toLocaleString()} CLP/{product.unit}</span>
                  <span className={`product-availability ${product.availability ? 'available' : 'out-of-stock'}`}>
                    {product.availability ? '🟢 Disponible' : '🔴 Agotado'}
                  </span>
                </div>
                <p className="product-origin">📍 Origen: {product.origin}</p>
                <p className="product-description">{product.description}</p>

                <button
                  className={`add-to-cart ${!product.availability ? 'disabled' : ''}`}
                  onClick={() => product.availability && onAddToCart(product)}
                  disabled={!product.availability}
                >
                  {product.availability ? 'Agregar al Carrito' : 'Agotado'}
                </button>
                <button
                  className="share-btn"
                  onClick={() => alert(`🔗 Compartir producto: ${product.name}\n\nSimulación de compartir en redes 🌿`)}
                >
                  Compartir 🔗
                </button>


                {/* ✅ Botón corregido */}
                <button
                  className="review-btn"
                  onClick={() => onOpenReviews(product)}
                >
                  ⭐ Ver Reseñas
                </button>

              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Products;
