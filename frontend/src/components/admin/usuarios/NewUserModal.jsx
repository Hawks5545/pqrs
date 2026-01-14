// src/components/admin/usuarios/NewUserModal.jsx
import React, { useEffect } from 'react';
import { BiX } from 'react-icons/bi';
import "../../../styles/admin/usuarios/new-user.css"; 

const NewUserModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulario enviado");
    onClose();
  };

  return (
    <div className={`new-user-overlay ${isOpen ? "open" : ""}`}>
      <div className={`new-user-content ${isOpen ? "open" : ""}`}>
        <div className="new-user-header">
          <h2>Nuevo Usuario</h2>
          <button className="new-user-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Nombre */}
          <div className="new-user-form-section">
            <h3>Nombre</h3>
            <div className="new-user-form-row">
              <div className="new-user-form-group">
                <input
                  type="text"
                  placeholder="Ej: Juan"
                  className="new-user-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Apellido */}
          <div className="new-user-form-section">
            <h3>Apellido</h3>
            <div className="new-user-form-row">
              <div className="new-user-form-group">
                <input
                  type="text"
                  placeholder="Ej: Pérez"
                  className="new-user-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Tipo de documento */}
          <div className="new-user-form-section">
            <h3>Tipo de documento</h3>
            <div className="new-user-form-row">
              <div className="new-user-form-group">
                <select className="new-user-form-select" required>
                  <option value="">Seleccione...</option>
                  <option value="CC">Cédula de Ciudadanía</option>
                  <option value="CE">Cédula de Extranjería</option>
                  <option value="NIT">NIT</option>
                  <option value="Pasaporte">Pasaporte</option>
                </select>
              </div>
            </div>
          </div>

          {/* Número de documento */}
          <div className="new-user-form-section">
            <h3>Número de documento</h3>
            <div className="new-user-form-row">
              <div className="new-user-form-group">
                <input
                  type="text"
                  placeholder="Ej: 123456789"
                  className="new-user-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Correo electrónico */}
          <div className="new-user-form-section">
            <h3>Correo electrónico</h3>
            <div className="new-user-form-row">
              <div className="new-user-form-group">
                <input
                  type="email"
                  placeholder="ejemplo@entidad.gov.co"
                  className="new-user-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Rol */}
          <div className="new-user-form-section">
            <h3>Rol</h3>
            <div className="new-user-form-group">
              <select className="new-user-form-select" required>
                <option value="">Seleccione...</option>
                <option value="Administrador">Administrador</option>
                <option value="Analista">Analista</option>
                <option value="Supervisor">Supervisor</option>
              </select>
            </div>
          </div>

          {/* Áreas responsables */}
          <div className="new-user-form-section">
            <h3>Área(s) responsable(s)</h3>
            <div className="new-user-form-group">
              <div className="new-user-area-selector">
                <button type="button" className="new-user-area-btn">
                  Seleccionar áreas (2 seleccionadas)
                </button>
                <div className="new-user-area-list">
                  <div className="new-user-area-item">ATC (Atención al Ciudadano)</div>
                  <div className="new-user-area-item">FIN (Finanzas)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="new-user-form-section">
            <h3>Estado</h3>
            <div className="new-user-form-group">
              <div className="new-user-status-options">
                <label>
                  <input type="radio" name="status" value="Activo" defaultChecked />
                  Activo
                </label>
                <label>
                  <input type="radio" name="status" value="Inactivo" />
                  Inactivo
                </label>
              </div>
            </div>
          </div>

          {/* Enviar enlace de establecimiento de contraseña */}
          <div className="new-user-form-section">
            <h3>Enviar enlace de establecimiento de contraseña</h3>
            <div className="new-user-form-group">
              <div className="new-user-send-checkbox">
                <label>
                  <input type="checkbox" name="sendLink" defaultChecked />
                  ✅ Enviar enlace
                </label>
              </div>
              <p className="new-user-send-note">
                El usuario recibirá un correo con un enlace para establecer su contraseña.
              </p>
            </div>
          </div>

          {/* Botones */}
          <div className="new-user-footer">
            <button type="button" className="new-user-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="new-user-btn-create">
              Crear Usuario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewUserModal;