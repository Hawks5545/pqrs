// src/components/admin/gestion-pqrs/DeleteAlert.jsx
import React from 'react';
import { BiX } from 'react-icons/bi';
import "../../../styles/admin/gestionpqrs/delete-alert.css";

const DeleteAlert = ({ isOpen, onClose, onConfirm, title = "¿Eliminar?", message = "¿Está seguro? Esta acción no se puede deshacer." }) => {
  if (!isOpen) return null;

  return (
    <div className={`delete-alert-overlay ${isOpen ? "open" : ""}`}>
      <div className="delete-alert-content">
        <button className="delete-alert-close" onClick={onClose}>
          <BiX size={20} />
        </button>

        <div className="delete-alert-body">
          <h3>{title}</h3>
          <p>{message}</p>
        </div>

        <div className="delete-alert-actions">
          <button className="delete-alert-btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button className="delete-alert-btn-confirm" onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAlert;
