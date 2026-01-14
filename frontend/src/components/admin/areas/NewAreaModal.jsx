// src/components/admin/gestion-pqrs/NewAreaModal.jsx
import React, { useEffect } from 'react';
import { BiX } from 'react-icons/bi';
import "../../../styles/admin/areas/new-area.css"; 

const NewAreaModal = ({ isOpen, onClose }) => {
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
    <div className={`new-area-overlay ${isOpen ? "open" : ""}`}>
      <div className={`new-area-content ${isOpen ? "open" : ""}`}>
        <div className="new-area-header">
          <h2>Nuevo Área</h2>
          <button className="new-area-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Nombre del área */}
          <div className="new-area-form-section">
            <h3>Nombre del área</h3>
            <div className="new-area-form-row">
              <div className="new-area-form-group">
                <input
                  type="text"
                  placeholder="Ej: Educación"
                  className="new-area-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Código/Sigla */}
          <div className="new-area-form-section">
            <h3>Código/Sigla</h3>
            <div className="new-area-form-row">
              <div className="new-area-form-group">
                <input
                  type="text"
                  placeholder="Ej: EDU"
                  className="new-area-form-input"
                  required
                />
              </div>
            </div>
            <p className="new-area-code-note">
              Máx. 5 caracteres. Se usará en reportes y listas.
            </p>
          </div>

          {/* Email responsable (opcional) */}
          <div className="new-area-form-section">
            <h3>Email responsable (opcional)</h3>
            <div className="new-area-form-row">
              <div className="new-area-form-group">
                <input
                  type="email"
                  placeholder="ejemplo@entidad.gov.co"
                  className="new-area-form-input"
                />
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="new-area-form-section">
            <h3>Estado</h3>
            <div className="new-area-form-group">
              <div className="new-area-status-options">
                <label>
                  <input type="radio" name="status" value="Inactivo" defaultChecked />
                  Inactivo
                </label>
                <label>
                  <input type="radio" name="status" value="Activo" />
                  Activo
                </label>
              </div>
            </div>
          </div>

          {/* Usuarios asignados */}
          <div className="new-area-form-section">
            <h3>Usuarios asignados</h3>
            <div className="new-area-form-group">
              <div className="new-area-user-selector">
                <button type="button" className="new-area-user-btn">
                  Asignar usuarios (3 seleccionados)
                </button>
                <div className="new-area-user-list">
                  <div className="new-area-user-item">Angel Díaz (Analista)</div>
                  <div className="new-area-user-item">Ana Rojas (supervisor)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Descripción */}
          <div className="new-area-form-section">
            <h3>Descripción</h3>
            <div className="new-area-form-group">
              <textarea
                placeholder="Explique con detalle su solicitud..."
                className="new-area-form-textarea"
                rows="4"
                required
              ></textarea>
            </div>
          </div>

          {/* Botones */}
          <div className="new-area-footer">
            <button type="button" className="new-area-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="new-area-btn-create">
              Crear Área
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewAreaModal;