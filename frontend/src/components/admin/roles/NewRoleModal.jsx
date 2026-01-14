// src/components/admin/gestion-pqrs/NewRoleModal.jsx
import React, { useEffect, useState } from 'react';
import { BiX } from 'react-icons/bi';
import "../../../styles/admin/roles/new-role.css"; 

// Lista de módulos y permisos
const PERMISSION_MODULES = [
  {
    name: 'PQRS',
    permissions: [
      { id: 'pqrs_view', label: 'Ver' },
      { id: 'pqrs_create', label: 'Crear' },
      { id: 'pqrs_edit', label: 'Editar' },
      { id: 'pqrs_delete', label: 'Eliminar' }
    ]
  },
  {
    name: 'Usuarios',
    permissions: [
      { id: 'users_view', label: 'Ver' },
      { id: 'users_create', label: 'Crear' },
      { id: 'users_edit', label: 'Editar' },
      { id: 'users_delete', label: 'Eliminar' }
    ]
  },
  {
    name: 'Roles',
    permissions: [
      { id: 'roles_view', label: 'Ver' },
      { id: 'roles_create', label: 'Crear' },
      { id: 'roles_edit', label: 'Editar' },
      { id: 'roles_delete', label: 'Eliminar' }
    ]
  },
  {
    name: 'Tipos',
    permissions: [
      { id: 'types_view', label: 'Ver' },
      { id: 'types_create', label: 'Crear' },
      { id: 'types_edit', label: 'Editar' }
    ]
  },
  {
    name: 'Estados',
    permissions: [
      { id: 'states_view', label: 'Ver' },
      { id: 'states_create', label: 'Crear' },
      { id: 'states_edit', label: 'Editar' }
    ]
  },
  {
    name: 'Áreas',
    permissions: [
      { id: 'areas_view', label: 'Ver' },
      { id: 'areas_create', label: 'Crear' },
      { id: 'areas_edit', label: 'Editar' }
    ]
  }
];

const NewRoleModal = ({ isOpen, onClose }) => {
  const [selectedPermissions, setSelectedPermissions] = useState(() => {
    // Marcar todos por defecto
    const all = {};
    PERMISSION_MODULES.forEach(module => {
      module.permissions.forEach(p => {
        all[p.id] = true;
      });
    });
    return all;
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Reiniciar permisos al abrir
      const all = {};
      PERMISSION_MODULES.forEach(module => {
        module.permissions.forEach(p => {
          all[p.id] = true;
        });
      });
      setSelectedPermissions(all);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handlePermissionToggle = (permId) => {
    setSelectedPermissions(prev => ({
      ...prev,
      [permId]: !prev[permId]
    }));
  };

  const totalPermissions = PERMISSION_MODULES.reduce((acc, module) => acc + module.permissions.length, 0);
  const grantedPermissions = Object.values(selectedPermissions).filter(v => v).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulario enviado", { selectedPermissions });
    onClose();
  };

  return (
    <div className={`new-role-overlay ${isOpen ? "open" : ""}`}>
      <div className={`new-role-content ${isOpen ? "open" : ""}`}>
        <div className="new-role-header">
          <h2>Nuevo Rol</h2>
          <button className="new-role-close-btn" onClick={onClose}>
            <BiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Nombre del rol */}
          <div className="new-role-form-section">
            <h3>Nombre del rol</h3>
            <div className="new-role-form-row">
              <div className="new-role-form-group">
                <input
                  type="text"
                  placeholder="Ej: Administrador"
                  className="new-role-form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Descripción */}
          <div className="new-role-form-section">
            <h3>Descripción</h3>
            <div className="new-role-form-row">
              <div className="new-role-form-group">
                <textarea
                  placeholder="Ej: Acceso total al sistema"
                  className="new-role-form-textarea"
                  rows="4"
                  required
                ></textarea>
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="new-role-form-section">
            <h3>Estado</h3>
            <div className="new-role-form-group">
              <div className="new-role-status-options">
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

          {/* Asignación de permisos */}
          <div className="new-role-form-section">
            <h3>Asignación de permisos</h3>
            <div className="new-role-permissions-summary">
              <span>{grantedPermissions}/{totalPermissions} permisos asignados</span>
            </div>
            <div className="new-role-permissions">
              {PERMISSION_MODULES.map((module) => (
                <div key={module.name} className="new-role-permission-module">
                  <h4>{module.name}</h4>
                  <div className="new-role-permission-group">
                    {module.permissions.map((perm) => (
                      <label key={perm.id} className="new-role-permission-item">
                        <input
                          type="checkbox"
                          checked={selectedPermissions[perm.id] || false}
                          onChange={() => handlePermissionToggle(perm.id)}
                        />
                        {perm.label}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botones */}
          <div className="new-role-footer">
            <button type="button" className="new-role-btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="new-role-btn-create">
              Crear Rol
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRoleModal;