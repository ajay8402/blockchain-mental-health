import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Patient from './components/Patient';
import Doctor from './components/Doctor';

const App = () => {
  return (
    <Router>
      <nav>
      </nav>
      <Routes>
        <Route path="/" element={<Patient />} />
        <Route path="/doctor" element={<Doctor />} />
      </Routes>
    </Router>
  );
};

export default App;
