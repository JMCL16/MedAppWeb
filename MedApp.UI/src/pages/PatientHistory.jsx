import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const PatientHistory = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [paciente, setPaciente] = useState(null);
  const [consultas, setConsultas] = useState([]);

  useEffect(() => {
    // Fetch patient info
    fetch(`http://localhost:5009/api/Pacientes/${id}`)
      .then(res => res.json())
      .then(data => setPaciente(data))
      .catch(err => console.error(err));

    // Fetch consultations
    fetch(`http://localhost:5009/api/Consultas/Paciente/${id}`)
      .then(res => res.json())
      .then(data => setConsultas(data))
      .catch(err => console.error(err));
  }, [id]);
  
  return (
    <div>
      <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '1rem', background: 'transparent', padding: '0.5rem' }}>
        <ArrowLeft size={20} /> Volver
      </button>
      <div className="glass-panel">
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '0.25rem' }}>Historial Médico y Consultas</h2>
        {paciente ? (
          <p className="text-muted" style={{ marginBottom: '2rem' }}>{paciente.nombre} {paciente.apellido} - Cédula: {paciente.cedula}</p>
        ) : (
          <p className="text-muted" style={{ marginBottom: '2rem' }}>Cargando paciente...</p>
        )}
        
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Motivo de Consulta</th>
                <th>Tratamiento Recetado</th>
              </tr>
            </thead>
            <tbody>
              {consultas.map(c => (
                <tr key={c.idConsulta}>
                  <td style={{ fontWeight: 500, color: 'var(--primary-color)' }}>{new Date(c.fechaConsulta).toLocaleDateString()}</td>
                  <td>{c.diagnostico}</td>
                  <td>{c.tratamiento}</td>
                </tr>
              ))}
              {consultas.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No hay consultas registradas para este paciente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PatientHistory;
