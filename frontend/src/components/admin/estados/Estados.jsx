// src/components/admin/estados/Estados.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiPencil, BiShow } from 'react-icons/bi';
import "../../../styles/admin/estados/estados.css";

// Modal
import NewEstadoModal from "./NewEstadoModal";

const Estados = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const estados = [
    { id: 1, name: 'En proceso', type: 'Intermedio', status: 'Activo' },
    { id: 2, name: 'Resuelto', type: 'Final', status: 'Activo' },
    { id: 3, name: 'Cancelado', type: 'Final', status: 'Activo' },
    { id: 4, name: 'Vencido', type: 'Final', status: 'Activo' },
  ];

  // 👇 Mostrar paginación solo si hay más de 20 estados
  const showPagination = estados.length > 20;

  return (
    <div className="estados-container">
      <header className="estados-header">
        <h1>Estados de PQRS</h1>
        <div className="estados-actions">
          <button className="neon-btn" onClick={() => setIsModalOpen(true)}>
            + Nuevo Estado
          </button>
          <div className="search-box">
            <input type="text" placeholder="Buscar..." className="search-input" />
            <button className="search-btn">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="estados-content">
        <div className="estados-table-container">
          <table className="estados-table">
            <thead>
              <tr>
                <th>Estado</th>
                <th>Tipo de estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {estados.map((estado) => (
                <tr key={estado.id}>
                  <td>{estado.name}</td>
                  <td>
                    <span className={`status-badge ${estado.type.toLowerCase()}`}>
                      {estado.type}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/estados/${estado.id}/editar`} className="action-link">
                        <BiPencil size={14} style={{ marginRight: '4px' }} />
                        Editar
                      </Link>
                      <Link to={`/admin/estados/${estado.id}/ver`} className="action-link">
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

      {/* 👇 PAGINACIÓN SOLO SI HAY +20 ESTADOS */}
      {showPagination && (
        <footer className="estados-footer">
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
      <NewEstadoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Estados;