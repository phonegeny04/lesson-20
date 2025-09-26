import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import StudentForm from './components/StudentForm.jsx';
import StudentAnalysis from './components/StudentAnalysis.jsx';
import StudentList from './components/StudentList.jsx';
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <nav>
          <ul>
            <li><NavLink to="/form">Форма</NavLink></li>
            <li><NavLink to="/analysis">Аналіз</NavLink></li>
            <li><NavLink to="/list">Список</NavLink></li>
          </ul>
        </nav>
        <div className="content">
          <Routes>
            <Route path="/form" element={<StudentForm />} />
            <Route path="/analysis" element={<StudentAnalysis />} />
            <Route path="/list" element={<StudentList />} />
            <Route path="/" element={<div className="container"><h2 style={{ textAlign: 'center' }}>Ласкаво просимо! Оберіть розділ у меню.</h2></div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;