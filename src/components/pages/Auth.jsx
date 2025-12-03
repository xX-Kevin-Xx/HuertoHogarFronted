import { useState } from 'react';
import UsuarioService from '../../services/UsuarioService';
import './Auth.css';

const Auth = ({ onBackToHome, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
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

    if (showLoginError) setShowLoginError(false);
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await UsuarioService.login(formData.email, formData.password);

    const data = response.data;
    console.log("📌 DATA RECIBIDA DEL BACKEND:", data);

    localStorage.setItem("token", data.token);

    localStorage.setItem(
      "user",
      JSON.stringify({
        id: data.id || null,
        nombre: data.nombre,
        correo: data.correo,
        rol: data.rol,
        telefono: data.telefono,
        direccion: data.direccion
      })
    );

    onLoginSuccess({
      id: data.id || null,
      nombre: data.nombre,
      correo: data.correo,
      rol: data.rol,
      telefono: data.telefono,
      direccion: data.direccion,
      token: data.token
    });

    setShowLoginError(false);

  } catch (error) {
    console.error("Error de inicio de sesión:", error);
    setShowLoginError(true);
  }
};

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const nuevoUsuario = {
        nombre: formData.name,
        correo: formData.email,
        password: formData.password,
        telefono: formData.phone,
        direccion: formData.address,
        rol: "USER",
      };

      await UsuarioService.register(nuevoUsuario);

      alert("✅ Registro exitoso. Ahora puedes iniciar sesión.");
      setIsLogin(true);

    } catch (error) {
      console.error("Error al registrar:", error);
      alert("❌ No se pudo registrar. Inténtalo nuevamente.");
    }
  };

  return (
    <div className="auth-page">
      <button className="back-home-btn" onClick={onBackToHome}>← Volver al Inicio</button>

      <div className="auth-container">
        <div className="auth-header">
          <h1>🌿 HuertoHogar</h1>
          <p>Del campo al hogar</p>
        </div>

        {isLogin ? (
          <div className="auth-form-container">
            <h2>🔐 Iniciar Sesión</h2>

            {showLoginError && (
              <div className="auth-error-message">
                ❌ Correo o contraseña incorrectos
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
                placeholder="Contraseña"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />

              <input
                type="tel"
                className="auth-input"
                placeholder="Teléfono"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />

              <input
                type="text"
                className="auth-input"
                placeholder="Dirección"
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
