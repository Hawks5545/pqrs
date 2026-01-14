// src/components/login/Login.jsx
import React, { useState } from 'react';
import { BiShow, BiHide } from 'react-icons/bi'; // Iconos para ver/ocultar contraseña
import { BsShieldCheck } from 'react-icons/bs'; // Icono de escudo
import { Link, useNavigate } from 'react-router-dom'; // ✅ useNavigate agregado

import '../../styles/login/Login.css';
import '../../styles/login/secure.css';

const Login = () => {
  const navigate = useNavigate(); // ✅ Hook de navegación
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
    // ✅ Redirigir a /admin después de login
    navigate('/admin');
  };

  return (
    <div className="login-container">
      {/* Columna izquierda: Formulario */}
      <div className="login-form">
        <div className="login-card"> 
          <h2>Inicia sesión</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo"
                className="email-input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                className="password-input"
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

            <div className="forgot-password">
              <a href="#forgot">¿Olvidaste tu contraseña?</a>
            </div>

            <button type="submit" className="continue-btn">
              Iniciar sesión
            </button>

            <div className="signup-link">
              ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
            </div>

            <div className="back-to-home">
              <Link to="/">← Volver al inicio</Link>
            </div>
          </form>
        </div>
      </div>

      <div className="secure-info">
        <div className="secure-card">
          <div className="secure-icon">
            <BsShieldCheck size={32} color="#007bff" />
          </div>
          <h3>Acceso Seguro</h3>
          <p>
            Nuestro sistema de PQRS protege tus datos personales con cifrado avanzado y políticas estrictas de privacidad.
            Tu solicitud se gestiona con total confidencialidad y seguimiento transparente.
          </p>
          <ul>
            <li>Autenticación segura con correo y contraseña</li>
            <li>Registro detallado de todos tus movimientos</li>
            <li>Protección de datos conforme a la ley de protección de datos (Ley 1981 de 2012)</li>
            <li>Número de radicado único para cada PQRS</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;