// src/components/admin/gestion-pqrs/NewEstadoModal.jsx
import React, { useEffect, useState } from 'react';
import { BiX } from 'react-icons/bi';
import "../../../styles/admin/estados/new-estado.css"; 

const NewEstadoModal = ({ isOpen, onClose }) => {
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000); // Desaparece después de 5 segundos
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
    <div className={`new-estado-overlay ${isOpen ? "open" : ""}`}>
      <div className={`new-estado-content ${isOpen ? "open" : ""}`}>
        <div className="new-estado-header">
          <h2>Nuevo Estado</h2>
          <button className="new-estado-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        {showAlert && (
          <div className="new-estado-alert">
            <i className="bi bi-exclamation-triangle"></i>
            Regla de negocio: Solo puede existir un estado de tipo "Inicial". Si ya existe uno, este no podrá guardarse como inicial.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Nombre del estado */}
          <div className="new-estado-form-section">
            <h3>Nombre del estado</h3>
            <div className="new-estado-form-row">
              <div className="new-estado-form-group">
                <input
                  type="text"
                  placeholder="Ej: En pausa"
                  className="new-estado-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Tipo de estado */}
          <div className="new-estado-form-section">
            <h3>Tipo de estado</h3>
            <div className="new-estado-form-group">
              <div className="new-estado-type-options">
                <button type="button" className="new-estado-type-btn">Inicial</button>
                <button type="button" className="new-estado-type-btn">Intermedio</button>
                <button type="button" className="new-estado-type-btn">Final</button>
              </div>
              <p className="new-estado-type-note">
                Inicial: primer estado (solo uno permitido)<br/>
                Intermedio: estados de trámite<br/>
                Final: cierre del PQRS
              </p>
            </div>
          </div>

          {/* ¿Requiere justificación? */}
          <div className="new-estado-form-section">
            <h3>¿Requiere justificación?</h3>
            <div className="new-estado-justification-options">
              <label>
                <input type="radio" name="justification" value="No" defaultChecked />
                No
              </label>
              <label>
                <input type="radio" name="justification" value="Si" />
                Sí
              </label>
            </div>
            <p className="new-estado-justification-note">
              Si se activa, el agente deberá escribir una explicación obligatoria al cambiar a otro estado.
            </p>
          </div>

          {/* Botones */}
          <div className="new-estado-footer">
            <button type="button" className="new-estado-btn-cancel" onClick={onClose}>
              Cancelar
            </button>

            <button className="new-estado-btn-create new-estado-btn-animated">
            Crear estado
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default NewEstadoModal;