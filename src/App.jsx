import React, { useState, useEffect } from "react";
import logo from './assets/images/Huerto Hogar 1.png';
import frutasFrescas from './assets/images/Categorias/frutas frescas.png';
import verdurasOrganicas from './assets/images/Categorias/verduras organicas.png';
import productoOrganico from './assets/images/Categorias/producto organico.jpg';
import lacteos from './assets/images/Categorias/lacteos.avif';
import manzanaFuji from './assets/images/Productos/manzana fuji.webp';
import naranjaValencia from './assets/images/Productos/naranja valencia.jpg';
import zanahorias from './assets/images/Productos/zanahorias.webp';
import Auth from './components/pages/Auth';
import UserProfile from './components/pages/UserProfile';
import Products from './components/pages/Products';
import Cart from './components/pages/Cart';
import OrderConfirmation from './components/pages/OrderConfirmation';
import DeliveryDatePicker from './components/pages/DeliveryDatePicker';
import { useLocation } from "react-router-dom";
import OrderReceipt from "./components/pages/OrderReceipt";
import OrderTracking from "./components/pages/OrderTracking";
import ReviewsPage from "./components/pages/ReviewsPage"
import Blog from "./components/pages/Blog";
import AboutUs from "./components/pages/AboutUs";
import AdminPanel from "./components/pages/AdminPanel";
import UsuarioService from "./services/UsuarioService";
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  if (token && savedUser) {
    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);

    if (parsedUser.role === "ADMIN") {
      setCurrentPage("admin");
    } else {
      setCurrentPage("home");
    }
  }
}, []);

  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('cart');

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState(null);

  const filterProducts = (category) => {
    console.log(`Filtrando por: ${category}`);
  }

  const handleLoginSuccess = (data) => {

  const finalUser = {
    name: data.nombre,
    email: data.correo,
    role: data.rol,
    loyaltyPoints: 0
  };

  localStorage.setItem("token", data.token);

  localStorage.setItem("user", JSON.stringify(finalUser));

  setUser(finalUser);

  if (finalUser.role === "ADMIN") {
    setCurrentPage("admin");
  } else {
    setCurrentPage("home");
  }
};

  const handleRegisterSuccess = (userData) => {
    setUser({ ...userData, loyaltyPoints: 0 });
    setCurrentPage('home');
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setUser(null);
  setCurrentPage("auth"); 
};

  const handleUpdateProfile = (updatedUserData) => {
    setUser(updatedUserData);
  };

  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const [preselectedCategory, setPreselectedCategory] = useState('Todos');

  const handleCategoryClick = (category) => {
    setPreselectedCategory(category);
    setCurrentPage('products');
  };

  const addToCart = (product) => {
    if (!product) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, {
          id: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          image: product.image,
          quantity: 1
        }];
      }
    });

    console.log(`Producto ${product.name} agregado al carrito`);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    if (!user) {
      alert("Por favor inicia sesión para completar tu compra.");
      setIsCartOpen(false);
      setCurrentPage("auth");
      return;
    }
    if (!selectedDeliveryDate) {
      setIsCartOpen(false);
      setShowDatePicker(true);
      return;
    }

    const orderData = {
      id: Date.now(),
      user: { name: user?.name || "Cliente HuertoHogar" },
      deliveryDate: selectedDeliveryDate.date,
      deliveryTime: selectedDeliveryDate.timeSlot,
      total: calculateTotal(),
      status: "pendiente",
      statusHistory: [
        {
          status: "pendiente",
          date: new Date().toLocaleString('es-CL'),
          description: "Tu pedido ha sido recibido",
          icon: "🧺"
        }
      ]
    };

    setOrders(prev => [...prev, orderData]);
    setCurrentOrder(orderData);
    const earnedPoints = Math.floor(orderData.total / 1000);

    setUser(prevUser => ({
      ...prevUser,
      loyaltyPoints: (prevUser?.loyaltyPoints || 0) + earnedPoints
    }));

    alert(`🎉 ¡Has ganado ${earnedPoints} puntos por tu compra!`);
    clearCart();
    setShowDatePicker(false);
    setSelectedDeliveryDate(null);

    setCurrentPage("order-receipt");

    simulateOrderUpdates(orderData.id);
  };


  const handleDateSelection = (deliveryInfo) => {
    setSelectedDeliveryDate(deliveryInfo);
    setShowDatePicker(false);
    setIsCartOpen(true);
  };

  const handleCancelDateSelection = () => {
    setShowDatePicker(false);
    setIsCartOpen(true);
  };

  const simulateOrderUpdates = (orderId) => {
    setTimeout(() => {
      setOrders(prev => prev.map(order =>
        order.id === orderId
          ? {
            ...order,
            status: 'preparacion',
            statusHistory: [
              ...order.statusHistory,
              {
                status: 'preparacion',
                date: new Date().toLocaleString('es-CL'),
                description: 'Tu pedido está en preparación',
                icon: '👨‍🍳'
              }
            ]
          }
          : order
      ));
    }, 10000);

    setTimeout(() => {
      setOrders(prev => prev.map(order =>
        order.id === orderId
          ? {
            ...order,
            status: 'encamino',
            statusHistory: [
              ...order.statusHistory,
              {
                status: 'encamino',
                date: new Date().toLocaleString('es-CL'),
                description: 'Tu pedido está en camino',
                icon: '🚚'
              }
            ]
          }
          : order
      ));
    }, 20000);

    setTimeout(() => {
      setOrders(prev => prev.map(order =>
        order.id === orderId
          ? {
            ...order,
            status: 'entregado',
            statusHistory: [
              ...order.statusHistory,
              {
                status: 'entregado',
                date: new Date().toLocaleString('es-CL'),
                description: '¡Pedido entregado!',
                icon: '🏠'
              }
            ]
          }
          : order
      ));
    }, 30000);
  };

  const [selectedProductForReview, setSelectedProductForReview] = useState(null);

  const handleOpenReviews = (product) => {
    setSelectedProduct(product);
    setCurrentPage("reviews");
  };

  const handleViewReviews = (product) => {
    setSelectedProduct(product);
    setCurrentPage("reviews");
  };




  const renderContent = () => {
    if (user && user.role === "ADMIN" && currentPage === "admin") {
      return (
        <AdminPanel
          onBackToHome={() => setCurrentPage("home")}
          onLogout={() => {
            UsuarioService.logout();   // <-- elimina token y usuario
            setUser(null);
            setCurrentPage("auth");
          }}
        />
      );
    }
    if (currentPage === 'auth') {
      return (
        <Auth
          onBackToHome={() => setCurrentPage('home')}
          onLoginSuccess={handleLoginSuccess}
          onRegisterSuccess={handleRegisterSuccess}
        />
      );
    }

    if (currentPage === 'profile') {
      return (
        <UserProfile
          user={user}
          onBackToHome={() => setCurrentPage('home')}
          onUpdateProfile={setUser}
        />
      );
    }

    if (currentPage === 'products') {
      return (
        <Products
          onBackToHome={() => setCurrentPage('home')}
          onAddToCart={addToCart}
          initialCategory={preselectedCategory}
          onOpenCart={() => setIsCartOpen(true)}
          cartItemsCount={calculateTotalItems()}
          onOpenReviews={handleOpenReviews}
        />
      );
    }

    if (currentPage === 'order-confirmation') {
      return (
        <OrderConfirmation
          order={currentOrder}
          onBackToHome={() => setCurrentPage('home')}
        />
      );
    }

    if (currentPage === 'order-receipt') {
      return (
        <OrderReceipt
          orderData={currentOrder}
          onTrackOrder={() => setCurrentPage('order-tracking')}
          onBackToHome={() => setCurrentPage('home')}
        />
      );
    }

    if (currentPage === 'order-tracking') {
      return (
        <OrderTracking
          orderData={currentOrder}
          onBackToHome={() => setCurrentPage('home')}
        />
      );
    }

    if (currentPage === "reviews" && selectedProduct) {
      return (
        <ReviewsPage
          product={selectedProduct}
          user={user}
          onBackToHome={() => setCurrentPage("products")}
          onLoginRedirect={() => setCurrentPage("auth")}
        />
      );
    }

    if (currentPage === "blog") {
      return <Blog onBackToHome={() => setCurrentPage("home")} />;
    }

    if (currentPage === 'about') {
      return <AboutUs onBackToHome={() => setCurrentPage('home')} />;
    }

    return (
      <>
        <header>
          <div className="container">
            <div className="header-top">
              <nav>
                <ul>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Inicio</a></li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage('products');
                      }}
                    >
                      Productos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage("blog");
                      }}
                    >
                      Blog
                    </a>
                  </li>

                  <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>Sobre Nosotros</a></li>
                  <li><a href="#">Contacto</a></li>
                  <li
                    className="cart-icon"
                    onClick={() => setIsCartOpen(true)}
                    style={{ cursor: 'pointer' }}
                  >
                    <i className="fas fa-shopping-cart"></i>
                    <span className="cart-count">{calculateTotalItems()}</span>
                  </li>
                  <li>
                    {user ? (
                      <div className="user-menu">
                        <span className="user-link">
                          <i className="fas fa-user"></i>
                          <span>Hola, {user.name}</span>
                        </span>

                        <div className="user-dropdown">

                          {user.role === "ADMIN" && (
                            <button
                              className="dropdown-item"
                              onClick={() => setCurrentPage("admin")}
                            >
                              Panel Administrador
                            </button>
                          )}

                          <button
                            className="dropdown-item"
                            onClick={() => setCurrentPage('profile')}
                          >
                            Mi Perfil
                          </button>

                          <button
                            className="dropdown-item"
                            onClick={() => {
                              UsuarioService.logout();
                              setUser(null);
                              setCurrentPage("auth");
                            }}
                          >
                            Cerrar Sesión
                          </button>
                        </div>
                      </div>
                    ) : (
                      <a
                        href="#"
                        className="user-link"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('auth');
                        }}
                      >
                        <i className="fas fa-user"></i>
                        <span>Cuenta</span>
                      </a>
                    )}

                  </li>
                </ul>
              </nav>
            </div>

            <div className="logo-main">
              <img
                src={logo}
                alt="HuertoHogar - Del campo al hogar"
                className="logo-img"
              />
            </div>
          </div>
        </header>

        <section className="hero">
          <div className="hero-content">
            <h1>Frescura del campo a tu hogar</h1>
            <p>Descubre la mejor selección de frutas, verduras y productos orgánicos</p>
            <a
              href="#"
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage('products');
              }}
            >
              Ver Productos
            </a>
          </div>
        </section>

        <section className="categories container">
          <h2 className="section-title">Nuestras Categorías</h2>
          <div className="category-grid">
            <div
              className="category-card"
              onClick={() => handleCategoryClick('Frutas Frescas')}
            >
              <div
                className="category-img"
                style={{ backgroundImage: `url(${frutasFrescas})` }}
              ></div>
              <div className="category-info">
                <h3>Frutas Frescas</h3>
                <p>Selección de las mejores frutas de temporada</p>
              </div>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick('Verduras Orgánicas')}
            >
              <div
                className="category-img"
                style={{ backgroundImage: `url(${verdurasOrganicas})` }}
              ></div>
              <div className="category-info">
                <h3>Verduras Orgánicas</h3>
                <p>Cultivadas sin pesticidas ni químicos</p>
              </div>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick('Productos Orgánicos')}
            >
              <div
                className="category-img"
                style={{ backgroundImage: `url(${productoOrganico})` }}
              ></div>
              <div className="category-info">
                <h3>Productos Orgánicos</h3>
                <p>Ingredientes naturales y procesados responsablemente</p>
              </div>
            </div>

            <div
              className="category-card"
              onClick={() => handleCategoryClick('Productos Lácteos')}
            >
              <div
                className="category-img"
                style={{ backgroundImage: `url(${lacteos})` }}
              ></div>
              <div className="category-info">
                <h3>Productos Lácteos</h3>
                <p>Leche, yogures y derivados de granjas locales</p>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-products container">
          <h2 className="section-title">Productos Destacados</h2>
          <div className="product-grid">
            <div className="product-card">
              <div
                className="product-img"
                style={{ backgroundImage: `url(${manzanaFuji})` }}
              ></div>
              <div className="product-info">
                <h3>Manzanas Fuji</h3>
                <div className="product-price">$1,200 CLP/kg</div>
                <p className="product-description">Crujientes y dulces, cultivadas en El Manzano Region de O'Higgins. Perfectas para niños y adultos.</p>
                <button className="add-to-cart" onClick={() => addToCart({
                  id: 'FR001',
                  name: 'Manzanas Fuji',
                  price: 1200,
                  unit: 'kg',
                  image: manzanaFuji
                })}>
                  Agregar al Carrito
                </button>
              </div>
            </div>
            <div className="product-card">
              <div
                className="product-img"
                style={{ backgroundImage: `url(${naranjaValencia})` }}
              ></div><div className="product-info">
                <h3>Naranjas Valencia</h3>
                <div className="product-price">$1,000 CLP/kg</div>
                <p className="product-description">Jugosas y ricas en vitamina C, ideales para hacer jugo o para consumo inmediato.</p>
                <button className="add-to-cart" onClick={() => addToCart({
                  id: 'FR002',
                  name: 'Naranjas Valencia',
                  price: 1000,
                  unit: 'kg',
                  image: naranjaValencia
                })}>
                  Agregar al Carrito
                </button>
              </div>
            </div>
            <div className="product-card">
              <div
                className="product-img"
                style={{ backgroundImage: `url(${zanahorias})` }}
              ></div>
              <div className="product-info">
                <h3>Zanahorias Orgánicas</h3>
                <div className="product-price">$900 CLP/kg</div>
                <p className="product-description">Cultivadas sin pesticidas en Melipilla. Excelente fuente de vitamina A y fibra.</p>
                <button className="add-to-cart" onClick={() => addToCart({
                  id: 'VR001',
                  name: 'Zanahorias Orgánicas',
                  price: 900,
                  unit: 'kg',
                  image: zanahorias
                })}>
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <div className="container footer-content">
            <div className="footer-section">
              <h3>HuertoHogar</h3>
              <p>Conectamos a las familias chilenas con el campo, promoviendo un estilo de vida saludable y sostenible.</p>
              <div className="social-icons">
                <a href="#" onClick={(e) => { e.preventDefault(); alert("🔗 Próximamente podrás seguirnos en Facebook 🌱"); }}>
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); alert("📸 Próximamente podrás seguirnos en Instagram 🌿"); }}>
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); alert("🐦 Próximamente podrás seguirnos en X (Twitter) 🌾"); }}>
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); alert("💬 Próximamente podrás contactarnos por WhatsApp 🍃"); }}>
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Enlaces Rápidos</h3>
              <ul>
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Productos</a></li>
                <li><a href="#">Sobre Nosotros</a></li>
                <li><a href="#">Contacto</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contacto</h3>
              <p><i className="fas fa-map-marker-alt"></i> Melipilla, Chile</p>
              <p><i className="fas fa-phone"></i> +56 9 1234 5678</p>
              <p><i className="fas fa-envelope"></i> info@huertohogar.cl</p>
            </div>
          </div>
          <div className="copyright container">
            <p>&copy; 2025 HuertoHogar - Todos los derechos reservados</p>
          </div>
        </footer>
      </>
    );
  };


  return (
    <div>
      {renderContent()}

      {isCartOpen && (
        <Cart
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveFromCart={removeFromCart}
          onClearCart={clearCart}
          onCloseCart={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
          selectedDeliveryDate={selectedDeliveryDate}
        />
      )}

      {showDatePicker && (
        <div className="modal-overlay">
          <DeliveryDatePicker
            onDateSelect={handleDateSelection}
            onCancel={handleCancelDateSelection}
          />
        </div>
      )}
    </div>
  );
}

export default App
