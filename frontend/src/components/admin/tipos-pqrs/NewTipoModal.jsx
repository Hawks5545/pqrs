// src/components/admin/gestion-pqrs/NewTipoModal.jsx
import React, { useEffect } from 'react';
import { BiX } from 'react-icons/bi';
import '../../../styles/admin/tipo/new-tipo.css';

const NewTipoModal = ({ isOpen, onClose }) => {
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
    <div className={`new-tipo-overlay ${isOpen ? "open" : ""}`}>
      <div className={`new-tipo-content ${isOpen ? "open" : ""}`}>
        <div className="new-tipo-header">
          <h2>Nuevo tipo de PQRS</h2>
          <button className="new-tipo-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Nombre del tipo */}
          <div className="new-tipo-form-section">
            <h3>Nombre del tipo</h3>
            <div className="new-tipo-form-row">
              <div className="new-tipo-form-group">
                <label>Nombre del tipo</label>
                <input
                  type="text"
                  placeholder="Ej: Queja, Petición, etc."
                  className="new-tipo-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="new-tipo-form-section">
            <h3>Estado</h3>
            <div className="new-tipo-form-group">
              <div className="new-tipo-status-options">
                <label>
                  <input type="radio" name="status" value="Activo" defaultChecked />
                  Activo
                </label>
                <label>
                  <input type="radio" name="status" value="Inactivo" />
                  Inactivo
                </label>
              </div>
              <p className="new-tipo-status-note">
                Los tipos inactivos no estarán disponibles al crear PQRS.
              </p>
            </div>
          </div>

          {/* Botones */}
          <div className="new-tipo-footer">
            <button type="button" className="new-tipo-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="new-tipo-btn-create">
              Crear Tipo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewTipoModal;