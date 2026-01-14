// src/components/admin/gestion-pqrs/NewPqrsModal.jsx
import React, { useEffect, useState } from "react";
import { BiX } from "react-icons/bi";
import "../../../styles/admin/gestionpqrs/new-pqrs.css"; 

const NewPqrsModal = ({ isOpen, onClose }) => {
  const [show, setShow] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setTimeout(() => setShow(false), 300);
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulario enviado");
    onClose();
  };

  return (
    <div className={`pqrs-modal-overlay ${isOpen ? "open" : "closing"}`}>
      <div className={`pqrs-modal-content ${isOpen ? "open" : "closing"}`}>
        <div className="pqrs-modal-header">
          <h2>Nuevo PQRS</h2>
          <button className="pqrs-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Remitente */}
          <div className="pqrs-form-section">
            <h3>Remitente</h3>
            <div className="pqrs-form-row">
              <div className="pqrs-form-group">
                <label>Nombre del remitente</label>
                <input
                  type="text"
                  placeholder="Ej: Juan Pérez"
                  className="pqrs-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Detalle del PQRS */}
          <div className="pqrs-form-section">
            <h3>Detalle del PQRS</h3>

            <div className="pqrs-form-row">
              <div className="pqrs-form-group">
                <label>Tipo de PQRS</label>
                <select className="pqrs-form-select" required>
                  <option value="">Seleccione...</option>
                  <option value="Queja">Queja</option>
                  <option value="Sugerencia">Sugerencia</option>
                  <option value="Petición">Petición</option>
                  <option value="Reclamo">Reclamo</option>
                </select>
              </div>

              <div className="pqrs-form-group">
                <label>Asunto</label>
                <input
                  type="text"
                  placeholder="Max. 100 caracteres"
                  className="pqrs-form-input"
                  required
                />
              </div>
            </div>

            <div className="pqrs-form-group">
              <label>Descripción</label>
              <textarea
                placeholder="Explique con detalle su solicitud..."
                className="pqrs-form-textarea"
                rows="4"
                required
              ></textarea>
            </div>
          </div>

          {/* Asignación */}
          <div className="pqrs-form-section">
            <h3>Asignación</h3>

            <div className="pqrs-form-row">
              <div className="pqrs-form-group">
                <label>Área responsable</label>
                <select className="pqrs-form-select" required>
                  <option value="">Seleccione...</option>
                  <option value="Logística">Logística</option>
                  <option value="TI">TI</option>
                  <option value="RH">RH</option>
                  <option value="Financiero">Financiero</option>
                </select>
              </div>

              <div className="pqrs-form-group">
                <label>Estado Inicial</label>
                <select className="pqrs-form-select" required>
                  <option value="En proceso">En proceso</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Resuelto">Resuelto</option>
                  <option value="Cancelado">Cancelado</option>
                  <option value="Vencido">Vencido</option>
                </select>
              </div>
            </div>

            <div className="pqrs-form-group">
              <label>Prioridad</label>
              <div className="pqrs-priority-options">
                <label>
                  <input type="radio" name="priority" value="Alta" defaultChecked />
                  Alta
                </label>
                <label>
                  <input type="radio" name="priority" value="Media" />
                  Media
                </label>
                <label>
                  <input type="radio" name="priority" value="Baja" />
                  Baja
                </label>
              </div>
            </div>
          </div>

          {/* Archivos adjuntos */}
          <div className="pqrs-form-section">
            <h3>Archivos adjuntos</h3>
            <div className="pqrs-file-upload">
              <input type="file" multiple className="pqrs-file-input" />
              <div className="pqrs-file-placeholder">Seleccionar archivos</div>
            </div>
          </div>

          {/* Botones */}
          <div className="pqrs-modal-footer">
            <button type="button" className="pqrs-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="pqrs-btn-create">
              Crear PQRS
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPqrsModal;
