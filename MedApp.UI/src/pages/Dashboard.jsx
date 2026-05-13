import { useState, useEffect } from 'react';
import { Users, Activity, CalendarDays, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalPacientes: 0, consultasHoy: 0, totalConsultas: 0, ultimasConsultas: [] });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'Usuario';

  useEffect(() => {
    fetch('http://localhost:5009/api/Dashboard/stats')
      .then(res => res.json())
      .then(data => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-container">
      <header className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.25rem' }}>Bienvenido/a, {username}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          Panel de control — {new Date().toLocaleDateString('es-DO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--secondary-color)', borderRadius: '12px', color: 'var(--primary-color)' }}>
            <Users size={28} />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Pacientes Activos</p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: '700', color: 'var(--primary-color)' }}>
              {loading ? '—' : stats.totalPacientes}
            </p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--success-color)' }}>
            <Activity size={28} />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Consultas Hoy</p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: '700', color: 'var(--success-color)' }}>
              {loading ? '—' : stats.consultasHoy}
            </p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', color: '#f59e0b' }}>
            <CalendarDays size={28} />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Consultas</p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: '700', color: '#f59e0b' }}>
              {loading ? '—' : stats.totalConsultas}
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Últimas consultas */}
        <div className="glass-panel">
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} color="var(--primary-color)" />
            Últimas Consultas
          </h2>
          {loading ? (
            <p className="text-muted">Cargando...</p>
          ) : stats.ultimasConsultas.length === 0 ? (
            <p className="text-muted">No hay consultas registradas aún.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {stats.ultimasConsultas.map(c => (
                <div key={c.idConsulta} style={{ padding: '0.75rem', background: 'var(--secondary-color)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600 }}>{c.paciente}</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{c.cedula}</p>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 500 }}>
                    {new Date(c.fechaConsulta).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Accesos rápidos */}
        <div className="glass-panel">
          <h2 style={{ marginBottom: '1.5rem' }}>Accesos Rápidos</h2>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Selecciona una acción para comenzar a trabajar.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button className="btn btn-primary" onClick={() => navigate('/pacientes/nuevo')}>
              Registrar Nuevo Paciente
            </button>
            <button className="btn" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)' }} onClick={() => navigate('/pacientes/buscar')}>
              Buscar Paciente
            </button>
            <button className="btn" style={{ background: 'white', border: '1px solid var(--border-color)' }} onClick={() => navigate('/consultas/nueva')}>
              Iniciar Nueva Consulta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
