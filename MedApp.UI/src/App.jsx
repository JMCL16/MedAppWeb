import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import NewPatient from './pages/NewPatient';
import SearchPatient from './pages/SearchPatient';
import NewConsultation from './pages/NewConsultation';
import PatientHistory from './pages/PatientHistory';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="usuarios" element={<Users />} />
          
          <Route path="pacientes/nuevo" element={<NewPatient />} />
          <Route path="pacientes/buscar" element={<SearchPatient />} />
          <Route path="pacientes/historial/:id" element={<PatientHistory />} />
          
          <Route path="consultas/nueva" element={<NewConsultation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
