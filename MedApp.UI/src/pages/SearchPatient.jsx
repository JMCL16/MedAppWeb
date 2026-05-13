import { useState, useEffect } from 'react';
import { Search, History, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCedula } from '../utils/formatters';

const SearchPatient = () => {
  const [query, setQuery] = useState('');
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (searchQuery) => {
    const q = searchQuery !== undefined ? searchQuery : query;
    setLoading(true);
    try {
      const url = q ? `http://localhost:5009/api/Pacientes?search=${encodeURIComponent(q)}` : 'http://localhost:5009/api/Pacientes';
      const res = await fetch(url);
      if (res.ok) setPatients(await res.json());
    } catch (err) {
      console.error('Error searching patients:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCedulaInput = (e) => {
    const formatted = formatCedula(e.target.value);
    setQuery(formatted);
    // Si tiene 13 chars (cédula completa) buscar inmediatamente
    if (formatted.replace(/-/g, '').length === 11) handleSearch(formatted);
  };

  useEffect(() => { handleSearch(''); }, []);

  return (
    <div className="search-container">
      <header className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.25rem' }}>Buscar Paciente</h1>
        <p className="text-muted">Busca pacientes por nombre o cédula para ver su historial o iniciar una consulta.</p>
      </header>

      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ margin: 0, flex: 1 }}>
            <label className="form-label">Nombre o Cédula</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Juan Pérez o 402-4939400-7"
              value={query}
              onChange={handleCedulaInput}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              maxLength={13}
            />
          </div>
          <button className="btn btn-primary" style={{ padding: '0.75rem 2rem', height: '45px' }} onClick={() => handleSearch()}>
            <Search size={20} /> Buscar
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Cédula</th>
              <th>Nombres y Apellidos</th>
              <th>Edad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Buscando...</td></tr>
            ) : patients.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 500 }}>{p.cedula}</td>
                <td>{p.nombre} {p.apellido}</td>
                <td>{p.edad ? `${p.edad} años` : '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn" style={{ padding: '0.5rem 1rem', background: 'var(--secondary-color)', color: 'var(--primary-color)' }}
                      onClick={() => navigate(`/pacientes/historial/${p.id}`)}>
                      <History size={18} /> Ver Historial
                    </button>
                    <button className="btn" style={{ padding: '0.5rem 1rem', background: 'rgba(16,185,129,0.1)', color: 'var(--success-color)' }}
                      onClick={() => navigate(`/consultas/nueva?pacienteId=${p.id}`)}>
                      <Stethoscope size={18} /> Nueva Consulta
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && patients.length === 0 && (
              <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No se encontraron pacientes.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SearchPatient;
