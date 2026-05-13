import { useEffect } from 'react';
import { Outlet, Link, useNavigate, Navigate } from 'react-router-dom';
import { Users, UserPlus, Search, LogOut, Home, Stethoscope } from 'lucide-react';
import './MainLayout.css';

const MainLayout = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    navigate('/login');
  };

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="layout-container">
      <aside className="sidebar glass-panel">
        <div className="sidebar-header">
          <Stethoscope className="logo-icon" size={32} color="var(--primary-color)" />
          <div>
            <h3>Consultorio</h3>
            <p className="subtitle">Dra. Luchy Romero</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item">
            <Home size={20} />
            <span>Inicio</span>
          </Link>
          <Link to="/pacientes/nuevo" className="nav-item">
            <UserPlus size={20} />
            <span>Pacientes</span>
          </Link>
          <Link to="/pacientes/buscar" className="nav-item">
            <Search size={20} />
            <span>Buscar Paciente</span>
          </Link>
          <Link to="/consultas/nueva" className="nav-item">
            <Stethoscope size={20} />
            <span>Consultas</span>
          </Link>
          <Link to="/usuarios" className="nav-item">
            <Users size={20} />
            <span>Gestionar Usuarios</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn nav-item logout-btn">
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
