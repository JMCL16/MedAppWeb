import { useState } from 'react';
import { Save } from 'lucide-react';
import { formatCedula, formatPhone } from '../utils/formatters';
import Toast from '../components/Toast';

const patologias = [
  "Diabetes", "Respiratorios", "Cardiacos", "Digestivos",
  "Estreñimiento", "Retencion de liquidos", "Insuficiencia Renal",
  "Convulsiones", "Cancer", "Varices", "Hipertension",
  "Hipoglicemia", "Embarazo", "Ninguno"
];

const initialFormState = {
  cedula: '', nombre: '', apellido: '', fechaNacimiento: '', genero: 'F',
  nacionalidad: 'Dominicana', direccion: '', ocupacion: '', telefono: '',
  operacionesPrevias: '', antecedentesFamiliares: ''
};

const NewPatient = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [selectedPatologias, setSelectedPatologias] = useState([]);
  const [toast, setToast] = useState(null); // { message, type }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCedula = (e) => {
    setFormData(prev => ({ ...prev, cedula: formatCedula(e.target.value) }));
  };

  const handlePhone = (e) => {
    setFormData(prev => ({ ...prev, telefono: formatPhone(e.target.value) }));
  };

  const handleCheckboxChange = (pat) => {
    setSelectedPatologias(prev =>
      prev.includes(pat) ? prev.filter(p => p !== pat) : [...prev, pat]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setToast(null);

    if (formData.cedula.replace(/-/g, '').length < 11) {
      setToast({ message: 'La cédula debe tener 11 dígitos.', type: 'error' });
      return;
    }

    const payload = {
      ...formData,
      antecedentesPatologicos: selectedPatologias
    };

    try {
      const res = await fetch('http://localhost:5009/api/Pacientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setToast({ message: 'Paciente guardado exitosamente.', type: 'success' });
        setFormData(initialFormState);
        setSelectedPatologias([]);
      } else if (res.status === 409) {
        const data = await res.json();
        setToast({ message: data.message || 'Ya existe un paciente con esa cédula.', type: 'error' });
      } else {
        const text = await res.text();
        setToast({ message: 'Error al guardar paciente: ' + text, type: 'error' });
      }
    } catch (err) {
      setToast({ message: 'Error de conexión con el servidor.', type: 'error' });
      console.error(err);
    }
  };

  const alertStyle = (type) => ({
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    fontSize: '0.9rem',
    border: `1px solid ${type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`,
    background: type === 'error' ? 'rgba(239,68,68,0.08)' : 'rgba(16,185,129,0.08)',
    color: type === 'error' ? '#ef4444' : 'var(--success-color)'
  });

  return (
    <div className="patient-container">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <header className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.25rem' }}>Registro de Paciente</h1>
        <p className="text-muted">Ingrese los datos personales y antecedentes médicos del paciente.</p>
      </header>

      <form className="glass-panel" style={{ background: 'rgba(255,255,255,0.85)' }} onSubmit={handleSubmit}>

        {/* Datos Personales */}
        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--primary-color)' }}>
          Datos Personales
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="form-group">
            <label className="form-label">No. Cédula</label>
            <input
              type="text"
              className="form-control"
              name="cedula"
              value={formData.cedula}
              onChange={handleCedula}
              placeholder="000-0000000-0"
              maxLength={13}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Nombres</label>
            <input type="text" className="form-control" name="nombre" value={formData.nombre} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Apellidos</label>
            <input type="text" className="form-control" name="apellido" value={formData.apellido} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Fecha de Nacimiento</label>
            <input type="date" className="form-control" name="fechaNacimiento" value={formData.fechaNacimiento} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Sexo</label>
            <select className="form-control" name="genero" value={formData.genero} onChange={handleChange}>
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Nacionalidad</label>
            <input type="text" className="form-control" name="nacionalidad" value={formData.nacionalidad} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Dirección</label>
            <input type="text" className="form-control" name="direccion" value={formData.direccion} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Ocupación</label>
            <input type="text" className="form-control" name="ocupacion" value={formData.ocupacion} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Número Telefónico</label>
            <input
              type="text"
              className="form-control"
              name="telefono"
              value={formData.telefono}
              onChange={handlePhone}
              placeholder="000-000-0000"
              maxLength={12}
            />
          </div>
        </div>

        {/* Antecedentes Médicos */}
        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--primary-color)' }}>
          Antecedentes Médicos
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="form-group">
            <label className="form-label">Operaciones Previas</label>
            <textarea className="form-control" rows="3" name="operacionesPrevias" value={formData.operacionesPrevias} onChange={handleChange}></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Enfermedades Hereditarias</label>
            <textarea className="form-control" rows="3" name="antecedentesFamiliares" value={formData.antecedentesFamiliares} onChange={handleChange}></textarea>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" style={{ marginBottom: '1rem' }}>Antecedentes Patológicos</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', background: 'rgba(248,250,252,0.5)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            {patologias.map(pat => (
              <label key={pat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={selectedPatologias.includes(pat)}
                  onChange={() => handleCheckboxChange(pat)}
                  style={{ width: '1.1rem', height: '1.1rem', accentColor: 'var(--primary-color)' }}
                />
                <span style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{pat}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '3rem', gap: '1rem' }}>
          <button type="button" className="btn" style={{ background: 'white', border: '1px solid var(--border-color)' }}
            onClick={() => { setFormData(initialFormState); setSelectedPatologias([]); setError(''); setSuccess(''); }}>
            Limpiar
          </button>
          <button type="submit" className="btn btn-primary">
            <Save size={20} /> Guardar Paciente
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewPatient;
