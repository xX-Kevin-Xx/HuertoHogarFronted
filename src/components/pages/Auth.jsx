import { useState } from 'react';
import './Auth.css';

const Auth = ({ onBackToHome, onLoginSuccess, onRegisterSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [showLoginError, setShowLoginError] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Ocultar error cuando el usuario empiece a escribir
    if (showLoginError) setShowLoginError(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Buscar si el usuario está registrado
    const userExists = registeredUsers.find(
      user => user.email === formData.email && user.password === formData.password
    );
    
    if (userExists) {
      // Login exitoso
      onLoginSuccess(userExists);
      setShowLoginError(false);
    } else {
      // Mostrar error y sugerir registro
      setShowLoginError(true);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // Verificar si el usuario ya existe
    const userExists = registeredUsers.some(user => user.email === formData.email);
    
    if (userExists) {
      alert('📧 Este correo ya está registrado. ¿Quieres iniciar sesión?');
      setIsLogin(true); // Cambiar a login automáticamente
      return;
    }
    
    // Registrar nuevo usuario
    setRegisteredUsers(prev => [...prev, formData]);
    onRegisterSuccess(formData);
  };

  return (
    <div className="auth-page">
      <button className="back-home-btn" onClick={onBackToHome}>
        ← Volver al Inicio
      </button>
      
      <div className="auth-container">
        <div className="auth-header">
          <h1>🌿 HuertoHogar</h1>
          <p>Del campo al hogar</p>
        </div>
        
        {isLogin ? (
          <div className="auth-form-container">
            <h2>🔐 Iniciar Sesión</h2>
            
            {/* Mensaje de error */}
            {showLoginError && (
              <div className="auth-error-message">
                <p>❌ Correo o contraseña incorrectos</p>
                <p>
                  ¿No tienes cuenta?{' '}
                  <a 
                    href="#" 
                    onClick={(e) => { 
                      e.preventDefault(); 
                      setIsLogin(false); 
                      setShowLoginError(false);
                    }}
                    className="error-link"
                  >
                    <strong>Regístrate aquí</strong>
                  </a>
                </p>
              </div>
            )}
            
            <form className="auth-form" onSubmit={handleLogin}>
              <input 
                type="email" 
                className="auth-input" 
                placeholder="Correo electrónico" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required 
              />
              <input 
                type="password" 
                className="auth-input" 
                placeholder="Contraseña" 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required 
              />
              <button type="submit" className="auth-btn">Ingresar</button>
            </form>
            
            <p className="auth-switch">
              ¿No tienes cuenta? 
              <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); }}>
                Registrarse
              </a>
            </p>
          </div>
        ) : (
          <div className="auth-form-container">
            <h2>📝 Crear Cuenta</h2>
            <form className="auth-form" onSubmit={handleRegister}>
              <input 
                type="text" 
                className="auth-input" 
                placeholder="Nombre completo" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required 
              />
              <input 
                type="email" 
                className="auth-input" 
                placeholder="Correo electrónico" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required 
              />
              <input 
                type="password" 
                className="auth-input" 
                placeholder="Contraseña (mínimo 6 caracteres)" 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required 
              />
              <input 
                type="tel" 
                className="auth-input" 
                placeholder="Teléfono de contacto" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
              <input 
                type="text" 
                className="auth-input" 
                placeholder="Dirección de entrega" 
                name="address"
                value={formData.address}
                onChange={handleInputChange}
              />
              <button type="submit" className="auth-btn">Registrarse</button>
            </form>
            <p className="auth-switch">
              ¿Ya tienes cuenta? 
              <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(true); }}>
                Iniciar sesión
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;