// src/components/admin/gestion-pqrs/Areas.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiPencil, BiShow } from 'react-icons/bi';
import "../../../styles/admin/areas/areas.css";

// Modal
import NewAreaModal from "./NewAreaModal";

const Areas = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const areas = [
    { id: 1, name: 'Atención al Ciudadano', code: 'ATC', users: 4, email: 'atencion@entidad.gov.co', status: 'Activo', description: 'Atención ciudadana' },
    { id: 2, name: 'Finanzas', code: 'FIN', users: 3, email: 'finanzas@entidad.gov.co', status: 'Activo', description: 'Gestión financiera' },
    { id: 3, name: 'Educación', code: 'EDU', users: 2, email: 'educacion@entidad.gov.co', status: 'Inactivo', description: 'Educación pública' },
  ];

  // 👇 Mostrar paginación solo si hay más de 20 áreas
  const showPagination = areas.length > 20;

  return (
    <div className="areas-container">
      <header className="areas-header">
        <h1>Gestión de Áreas</h1>
        <div className="areas-actions">
          <button className="neon-btn" onClick={() => setIsModalOpen(true)}>
            + Nueva Área
          </button>
          <div className="search-box">
            <input type="text" placeholder="Buscar..." className="search-input" />
            <button className="search-btn">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="areas-content">
        <div className="areas-table-container">
          <table className="areas-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Área</th>
                <th>Código</th>
                <th>Usuarios asignados</th>
                <th>Email</th>
                <th>Estado</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((area) => (
                <tr key={area.id}>
                  <td>{area.id}</td>
                  <td>{area.name}</td>
                  <td>{area.code}</td>
                  <td>{area.users}</td>
                  <td>{area.email}</td>
                  <td>
                    <span className={`status-badge ${area.status.toLowerCase()}`}>
                      {area.status}
                    </span>
                  </td>
                  <td>{area.description}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/areas/${area.id}/editar`} className="action-link">
                        <BiPencil size={14} style={{ marginRight: '4px' }} />
                        Editar
                      </Link>
                      <Link to={`/admin/areas/${area.id}/ver`} className="action-link">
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

      {/* 👇 PAGINACIÓN SOLO SI HAY +20 ÁREAS */}
      {showPagination && (
        <footer className="areas-footer">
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
      <NewAreaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Areas;