// src/components/login/Register.jsx
import React, { useState } from 'react';
import { BiShow, BiHide } from 'react-icons/bi';
import { BsShieldCheck } from 'react-icons/bs';
import { Link } from 'react-router-dom';

import '../../styles/login/register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    documentType: 'CC',
    documentNumber: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });

  // Estado para controlar la visibilidad de la contraseña
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Aquí iría la lógica de registro
  };

  return (
    <div className="register-container">
      {/* Columna izquierda: Registro Seguro */}
      <div className="secure-info">
        <div className="secure-card">
          <div className="inner">
            <div className="secure-icon">
              <BsShieldCheck size={32} color="#007bff" />
            </div>
            <h3>Registro Seguro</h3>
            <p>
              Crea tu cuenta en nuestro sistema de PQRS y accede de forma segura a todos los servicios.
              Tus datos estarán protegidos bajo estrictas políticas de privacidad y cifrado avanzado.
            </p>
            <ul>
              <li>Registro rápido y confiable</li>
              <li>Protección de datos personales (Ley 1581 de 2012)</li>
              <li>Acceso seguro con correo y contraseña</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Columna derecha: Formulario */}
      <div className="register-form">
        <div className="register-card">
          <div className="inner">
            <h2>Regístrate</h2>
            <form onSubmit={handleSubmit}>
              {/* Fila 1: Nombre + Apellido */}
              <div className="form-row">
                <div className="input-group">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Nombre"
                    className="input-field"
                    required
                  />
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Apellido"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Fila 2: Tipo de documento + Número de documento */}
              <div className="form-row">
                <div className="input-group">
                  <select
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="CC">Cédula de Ciudadanía</option>
                    <option value="CE">Cédula de Extranjería</option>
                    <option value="TI">Tarjeta de Identidad</option>
                    <option value="PA">Pasaporte</option>
                  </select>
                </div>
                <div className="input-group">
                  <input
                    type="text"
                    name="documentNumber"
                    value={formData.documentNumber}
                    onChange={handleChange}
                    placeholder="Número de documento"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Fila 3: Correo + Teléfono */}
              <div className="form-row">
                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Correo electrónico"
                    className="input-field"
                    required
                  />
                </div>
                <div className="input-group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Teléfono"
                    className="input-field"
                    required
                  />
                </div>
              </div>
              
              {/* Fila 4: Dirección */}
              <div className="form-row">
                <div className="input-group full-width">
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Dirección"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Fila 5: Contraseña con botón para mostrar/ocultar */}
              <div className="form-row">
                <div className="input-group full-width">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Contraseña"
                    className="input-field"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <BiHide size={16} /> : <BiShow size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="register-btn">
                Regístrate
              </button>

              <div className="login-link">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
              </div>

              <div className="back-to-home">
                <Link to="/">← Volver al inicio</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;