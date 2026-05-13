import { useState, useEffect } from 'react';
import { UserPlus, Edit, X, Check, KeyRound } from 'lucide-react';
import Toast from '../components/Toast';

const Users = () => {
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ userName: '', password: '', roles: '' });
  const [editData, setEditData] = useState({ id: null, roles: '', newPassword: '', activo: true });
  const [toast, setToast] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:5009/api/Usuarios');
      if (res.ok) setUsers(await res.json());
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setToast(null);
    try {
      const res = await fetch('http://localhost:5009/api/Usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setShowModal(false);
        setFormData({ userName: '', password: '', roles: '' });
        fetchUsers();
        setToast({ message: 'Usuario registrado exitosamente.', type: 'success' });
      } else {
        const data = await res.json();
        setToast({ message: data.message || 'Error al registrar usuario', type: 'error' });
      }
    } catch (err) {
      setToast({ message: 'Error de conexión', type: 'error' });
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const body = { roles: editData.roles, activo: editData.activo };
      if (editData.newPassword) body.newPassword = editData.newPassword;

      const res = await fetch(`http://localhost:5009/api/Usuarios/${editData.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowEditModal(false);
        fetchUsers();
        setToast({ message: 'Usuario actualizado correctamente.', type: 'success' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleActive = async (user) => {
    try {
      await fetch(`http://localhost:5009/api/Usuarios/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activo: !user.activo })
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };


  const openEdit = (user) => {
    setEditData({ id: user.id, roles: user.roles || '', newPassword: '', activo: user.activo });
    setShowEditModal(true);
  };

  const rolesMap = { Admin: 'Administrador', Medico: 'Médico', Recep: 'Recepcionista', SuperAdmin: 'SuperAdmin' };

  return (
    <div className="users-container">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Gestión de Usuarios</h1>
          <p className="text-muted">Administra los accesos al sistema del consultorio.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <UserPlus size={20} /> Nuevo Usuario
        </button>
      </header>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td style={{ fontWeight: 500 }}>{user.userName}</td>
                <td>{rolesMap[user.roles] || user.roles}</td>
                <td>
                  <button
                    onClick={() => handleToggleActive(user)}
                    title={user.activo ? 'Desactivar usuario' : 'Activar usuario'}
                    style={{
                      padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem',
                      fontWeight: 500, cursor: 'pointer', border: 'none',
                      backgroundColor: user.activo ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      color: user.activo ? 'var(--success-color)' : 'var(--danger-color)',
                      display: 'inline-flex', alignItems: 'center', gap: '0.3rem'
                    }}
                  >
                    {user.activo ? <><Check size={14} /> Activo</> : <><X size={14} /> Inactivo</>}
                  </button>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn"
                      title="Editar usuario"
                      onClick={() => openEdit(user)}
                      style={{ padding: '0.4rem 0.8rem', background: 'var(--secondary-color)', color: 'var(--primary-color)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                    >
                      <Edit size={16} /> Editar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No hay usuarios registrados.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Crear Usuario */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', background: 'white' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Registrar Nuevo Usuario</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">Nombre de Usuario</label>
                <input type="text" className="form-control" required value={formData.userName} onChange={e => setFormData({ ...formData, userName: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-control" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Rol</label>
                <select className="form-control" required value={formData.roles} onChange={e => setFormData({ ...formData, roles: e.target.value })}>
                  <option value="">Seleccione un rol</option>
                  <option value="Admin">Administrador</option>
                  <option value="Medico">Médico</option>
                  <option value="Recep">Recepcionista</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn" style={{ flex: 1, border: '1px solid var(--border-color)', background: 'transparent' }} onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Registrar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Editar Usuario */}
      {showEditModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', background: 'white' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Editar Usuario</h2>
            <form onSubmit={handleEdit}>
              <div className="form-group">
                <label className="form-label">Rol</label>
                <select className="form-control" value={editData.roles} onChange={e => setEditData({ ...editData, roles: e.target.value })}>
                  <option value="Admin">Administrador</option>
                  <option value="Medico">Médico</option>
                  <option value="Recep">Recepcionista</option>
                  <option value="SuperAdmin">SuperAdmin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <KeyRound size={16} /> Nueva Contraseña <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(dejar vacío para no cambiar)</span>
                </label>
                <input type="password" className="form-control" value={editData.newPassword} onChange={e => setEditData({ ...editData, newPassword: e.target.value })} />
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <input type="checkbox" id="activoCheck" checked={editData.activo} onChange={e => setEditData({ ...editData, activo: e.target.checked })} style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--primary-color)' }} />
                <label htmlFor="activoCheck" className="form-label" style={{ margin: 0, cursor: 'pointer' }}>Usuario activo</label>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn" style={{ flex: 1, border: '1px solid var(--border-color)', background: 'transparent' }} onClick={() => setShowEditModal(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Guardar Cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
