import { useState, useEffect } from 'react';
import { Save, User } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';

const NewConsultation = () => {
  const [searchParams] = useSearchParams();
  const pacienteId = searchParams.get('pacienteId');
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const [fecha, setFecha] = useState(today);
  const [diagnostico, setDiagnostico] = useState('');
  const [tratamiento, setTratamiento] = useState('');
  const [paciente, setPaciente] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (pacienteId) {
      fetch(`http://localhost:5009/api/Pacientes/${pacienteId}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => setPaciente(data))
        .catch(() => setPaciente(null));
    }
  }, [pacienteId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setToast(null);
    if (!pacienteId) {
      setToast({ message: 'Debes seleccionar un paciente desde el módulo de Búsqueda.', type: 'error' });
      return;
    }

    try {
      const res = await fetch('http://localhost:5009/api/Consultas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pacienteId: parseInt(pacienteId),
          fechaConsulta: fecha + 'T00:00:00',
          diagnostico,
          tratamiento
        })
      });

      if (res.ok) {
        navigate(`/pacientes/historial/${pacienteId}`);
      } else {
        const data = await res.json();
        setToast({ message: data.message || 'Error al guardar la consulta.', type: 'error' });
      }
    } catch (err) {
      setToast({ message: 'Error de conexión con el servidor.', type: 'error' });
      console.error(err);
    }
  };

  return (
    <div className="consultation-container">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      <header className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.25rem' }}>Nueva Consulta</h1>
        <p className="text-muted">Registra el motivo y tratamiento de la consulta médica.</p>
      </header>

      {/* Panel paciente */}
      <div className="glass-panel" style={{ background: 'var(--secondary-color)', marginBottom: '2rem', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ padding: '1rem', background: 'white', borderRadius: '50%', color: 'var(--primary-color)' }}>
          <User size={32} />
        </div>
        <div>
          <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>Paciente Actual</h3>
          {paciente ? (
            <>
              <p style={{ margin: '0.25rem 0 0', fontWeight: 600, fontSize: '1.1rem' }}>{paciente.nombre} {paciente.apellido}</p>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Cédula: {paciente.cedula}</p>
            </>
          ) : (
            <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)' }}>
              {pacienteId ? 'Cargando paciente...' : 'Ningún paciente seleccionado. Ve a Buscar Paciente primero.'}
            </p>
          )}
        </div>
      </div>

      <form className="glass-panel" onSubmit={handleSubmit}>


        <div className="form-group" style={{ maxWidth: '300px' }}>
          <label className="form-label">Fecha de Consulta</label>
          <input type="date" className="form-control" value={fecha} onChange={e => setFecha(e.target.value)} max={today} />
        </div>

        <div className="form-group">
          <label className="form-label">Motivo de la Consulta (Descripción)</label>
          <textarea className="form-control" rows="4" placeholder="Describa los síntomas y el motivo de la visita..."
            required value={diagnostico} onChange={e => setDiagnostico(e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Tratamiento e Indicaciones</label>
          <textarea className="form-control" rows="5" placeholder="Describa el tratamiento recetado..."
            required value={tratamiento} onChange={e => setTratamiento(e.target.value)} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', gap: '1rem' }}>
          <button type="button" className="btn" style={{ background: 'white', border: '1px solid var(--border-color)' }} onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={!pacienteId}>
            <Save size={20} /> Guardar Consulta
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewConsultation;
