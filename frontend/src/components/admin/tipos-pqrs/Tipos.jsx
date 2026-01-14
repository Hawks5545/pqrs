// src/components/admin/tipo/Tipos.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiPencil, BiShow } from 'react-icons/bi';
import "../../../styles/admin/tipo/tipo.css";

// Modal
import NewTipoModal from "./NewTipoModal";

const Tipos = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tipos = [
    { id: 1, name: 'Petición', status: 'Activo' },
    { id: 2, name: 'Queja', status: 'Activo' },
    { id: 3, name: 'Reclamo', status: 'Activo' },
    { id: 4, name: 'Sugerencia', status: 'Activo' },
  ];

  // 👇 Mostrar paginación solo si hay más de 20 tipos
  const showPagination = tipos.length > 20;

  return (
    <div className="tipos-container">
      <header className="tipos-header">
        <h1>Tipos de PQRS</h1>
        <div className="tipos-actions">
          <button className="neon-btn" onClick={() => setIsModalOpen(true)}>
            + Nuevo Tipo
          </button>
          <div className="search-box">
            <input type="text" placeholder="Buscar..." className="search-input" />
            <button className="search-btn">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="tipos-content">
        <div className="tipos-table-container">
          <table className="tipos-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {tipos.map((tipo) => (
                <tr key={tipo.id}>
                  <td>{tipo.name}</td>
                  <td>
                    <span className={`status-badge ${tipo.status.toLowerCase()}`}>
                      {tipo.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/tipos/${tipo.id}/editar`} className="action-link">
                        <BiPencil size={14} style={{ marginRight: '4px' }} />
                        Editar
                      </Link>
                      <Link to={`/admin/tipos/${tipo.id}/ver`} className="action-link">
                        <BiShow size={14} style={{ marginRight: '4px' }} />
                        Ver
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 👇 PAGINACIÓN SOLO SI HAY +20 TIPOS */}
      {showPagination && (
        <footer className="tipos-footer">
          <div className="pagination-info">
            Mostrando 1-4 de 142
          </div>
          <div className="pagination-controls">
            <button className="pagination-btn">Anterior</button>
            <button className="pagination-btn">Siguiente</button>
          </div>
        </footer>
      )}

      {/* MODAL */}
      <NewTipoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Tipos;