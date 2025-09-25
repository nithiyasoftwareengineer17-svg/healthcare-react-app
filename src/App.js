 import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Tabs from './Component/Tabs';
import Dashboard from './Component/Dashboard/Dashboard';
import Patient from './Component/Patient/PatientDetails';

function App() {
  return (
    <Router>
      <Tabs />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patient" element={<Patient />} />
      </Routes>
    </Router>
  );
}

export default App;