import React, { useState, useEffect } from "react";
import "./Products.css";
import ProductoService from "../../services/ProductoService";

const Products = ({ onBackToHome, onAddToCart, initialCategory, onOpenCart, cartItemsCount, onOpenReviews }) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [productsData, setProductsData] = useState([]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await ProductoService.getAll();
        setProductsData(response.data);
      } catch (error) {
        console.error("Error cargando productos del backend:", error);
      }
    };

    fetchProducts();
  }, []);

  const filterProducts = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts = productsData
    .map((p) => ({
      id: p.id,
      name: p.nombre,
      category: p.categoria,
      price: p.precio,
      description: p.descripcion,
      image: p.imagenUrl,
      unit: "unidad",
      origin: "Huerto Hogar",
      availability: p.stock > 0
    }))
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
                <li>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      onBackToHome();
                    }}
                  >
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#" className="active">
                    Productos
                  </a>
                </li>
                <li
                  className="cart-icon"
                  onClick={onOpenCart}
                  style={{ cursor: "pointer" }}
                >
                  <i className="fas fa-shopping-cart"></i>
                  <span className="cart-count">{cartItemsCount}</span>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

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
          {[
            "Todos",
            "Frutas Frescas",
            "Verduras Orgánicas",
            "Productos Orgánicos",
            "Productos Lácteos",
          ].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => filterProducts(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="products-catalog container">
        <h2 className="section-title">
          {selectedCategory === "Todos"
            ? "Todos Nuestros Productos"
            : `Productos: ${selectedCategory}`}
          <span className="product-count">({filteredProducts.length} productos)</span>
        </h2>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-img"
                style={{ backgroundImage: `url(${product.image})` }}
              ></div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-meta">
                  <span className="product-price">
                    ${product.price.toLocaleString()} CLP/{product.unit}
                  </span>
                  <span
                    className={`product-availability ${
                      product.availability ? "available" : "out-of-stock"
                    }`}
                  >
                    {product.availability ? "🟢 Disponible" : "🔴 Agotado"}
                  </span>
                </div>

                <p className="product-description">{product.description}</p>

                <button
                  className={`add-to-cart ${!product.availability ? "disabled" : ""}`}
                  onClick={() =>
                    product.availability && onAddToCart(product)
                  }
                  disabled={!product.availability}
                >
                  {product.availability ? "Agregar al Carrito" : "Agotado"}
                </button>

                <button
                  className="share-btn"
                  onClick={() =>
                    alert(`🔗 Compartir producto: ${product.name}\n\nSimulación 🌿`)
                  }
                >
                  Compartir 🔗
                </button>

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
