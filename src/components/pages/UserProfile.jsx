import React from "react"
import { useState } from 'react';
import './UserProfile.css';

const UserProfile = ({ user, onBackToHome, onUpdateProfile }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile(formData);
    alert('Perfil actualizado');
    onBackToHome();
  };

  return (
    <div className="profile-page">
      <button className="back-home-btn" onClick={onBackToHome}>
        ← Volver al Inicio
      </button>

      <div className="profile-container">
        <div className="profile-header">
          <h1>👤 Mi Perfil</h1>
          <p>Actualiza tu información personal</p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo</label>
            <input
              type="text"
              className="profile-input"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              className="profile-input"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Teléfono de Contacto</label>
            <input
              type="tel"
              className="profile-input"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+56 9 1234 5678"
            />
          </div>

          <div className="form-group">
            <label>Dirección de Entrega</label>
            <textarea
              className="profile-textarea"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Calle, número, comuna, región"
              rows="3"
            />
          </div>

          <div className="user-loyalty">
            <h3>🌟 Puntos de Fidelización</h3>
            <p>Tienes <strong>{user?.loyaltyPoints || 0}</strong> puntos acumulados.</p>
          </div>

          <button type="submit" className="profile-btn">
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;