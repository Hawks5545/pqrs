// src/components/admin/gestion-pqrs/Pqrs.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BiPencil, BiTrash } from "react-icons/bi";

import "../../../styles/admin/gestionpqrs/pqrs.css";

import NewPqrsModal from "./NewPqrsModal";
import DeleteAlert from "./DeleteAlert"; // ← AGREGADO

const Pqrs = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ESTADOS PARA EL MODAL DE ELIMINACIÓN  ← AGREGADO
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // =============================
  //  REGISTROS PARA PROBAR PAGINACIÓN
  // =============================
  const pqrs = Array.from({ length: 21 }).map((_, idx) => ({
    id: idx + 1,
    case: `PQR-2025-${String(idx + 1).padStart(3, "0")}`,
    date: "2025-11-01",
    type: idx % 2 === 0 ? "Queja" : "Petición",
    description: "Descripción de prueba",
    responsable: `Usuario ${idx + 1}`,
    area: "Logística",
    status:
      idx % 3 === 0
        ? "Pendiente"
        : idx % 3 === 1
        ? "Resuelto"
        : "Cancelado",
    priority:
      idx % 3 === 0
        ? "Alta"
        : idx % 3 === 1
        ? "Media"
        : "Baja",
    lastUpdate: "2025-11-10",
    archivo: "archivo",
  }));

  // =============================
  // PAGINACIÓN
  // =============================
  const recordsPerPage = 15;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(pqrs.length / recordsPerPage);
  const showPagination = pqrs.length > recordsPerPage;

  const startIndex = (currentPage - 1) * recordsPerPage;
  const paginatedRecords = pqrs.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // =============================
  // MANEJO DEL MODAL DE ELIMINACIÓN ← AGREGADO
  // =============================
  const openDeleteAlert = (id) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const closeDeleteAlert = () => {
    setIsDeleteOpen(false);
    setDeleteId(null);
  };

  const confirmDelete = () => {
    // Simulación: eliminar solo del front-end para prueba
    const index = pqrs.findIndex((p) => p.id === deleteId);
    if (index !== -1) {
      pqrs.splice(index, 1);
    }
    closeDeleteAlert();
  };

  return (
    <div className="pqrs-container">
      {/* HEADER */}
      <header className="pqrs-header">
        <h1>Gestión de PQRS</h1>

        <div className="pqrs-actions">
          <div className="action-row-1">
            <button
              className="neon-btn"
              onClick={() => setIsModalOpen(true)}
            >
              + Nuevo PQRS
            </button>
          </div>

          <div className="action-row-2">
            <div className="status-tabs">
              <button className="status-tab">Pendiente</button>
              <button className="status-tab">En proceso</button>
              <button className="status-tab">Resuelto</button>
              <button className="status-tab">Cerrado</button>
              <button className="status-tab">Vencido</button>
            </div>
          </div>

          <div className="action-row-3">
            <div className="search-box">
              <input
                type="text"
                placeholder="Buscar..."
                className="search-input"
              />
              <button className="search-btn">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENIDO */}
      <div className="pqrs-content">
        {/* TABLA */}
        <div className="pqrs-table-container">
          <table className="pqrs-table">
            <thead>
              <tr>
                <th>Caso</th>
                <th>Fecha</th>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Responsable</th>
                <th>Área</th>
                <th>Estado</th>
                <th>Prioridad</th>
                <th>Últ. actualización</th>
                <th>Archivo</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {paginatedRecords.map((pqr) => (
                <tr key={pqr.id}>
                  <td>{pqr.case}</td>
                  <td>{pqr.date}</td>
                  <td>{pqr.type}</td>
                  <td>{pqr.description}</td>
                  <td>{pqr.responsable}</td>
                  <td>{pqr.area}</td>

                  <td>
                    <span
                      className={`status-badge ${pqr.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {pqr.status}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`priority-badge ${pqr.priority.toLowerCase()}`}
                    >
                      {pqr.priority}
                    </span>
                  </td>

                  <td>{pqr.lastUpdate}</td>
                  <td>{pqr.archivo}</td>

                  <td>
                    <div className="actions">
                      <Link
                        to={`/admin/pqrs/${pqr.id}/editar`}
                        className="action-link"
                      >
                        <BiPencil
                          size={14}
                          style={{ marginRight: "16px" }}
                        />
                      </Link>

                      {/* BOTÓN DE ELIMINAR CONECTADO AL MODAL ← AGREGADO */}
                      <button
                        className="action-link delete-icon"
                        onClick={() => openDeleteAlert(pqr.id)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      >
                        <BiTrash size={14} color="red" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RESUMEN FIJO */}
        <div className="pqrs-summary">
          <h3>Resumen</h3>
          <div className="summary-item">
            <strong>Total:</strong> {pqrs.length}
          </div>
          <div className="summary-item">
            <strong>Pendiente:</strong> 10
          </div>
          <div className="summary-item">
            <strong>En proceso:</strong> 25
          </div>
          <div className="summary-item">
            <strong>Resuelto:</strong> 50
          </div>
          <div className="summary-item">
            <strong>Cancelado:</strong> 15
          </div>
          <div className="summary-item">
            <strong>Vencido:</strong> 10
          </div>
        </div>
      </div>

      {showPagination && (
        <footer className="pqrs-footer">
          <div className="pagination-info">
            Página {currentPage} de {totalPages}
          </div>

          <div className="pagination-controls">
            <button
              className="pagination-btn"
              onClick={handlePrev}
              disabled={currentPage === 1}
            >
              Anterior
            </button>

            <button
              className="pagination-btn"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              Siguiente
            </button>
          </div>
        </footer>
      )}

      <NewPqrsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* MODAL DE ELIMINACIÓN ← AGREGADO */}
      <DeleteAlert
        isOpen={isDeleteOpen}
        onClose={closeDeleteAlert}
        onConfirm={confirmDelete}
        title="¿Eliminar PQRS?"
        message="Esta acción no se puede deshacer."
      />
    </div>
  );
};

export default Pqrs;
