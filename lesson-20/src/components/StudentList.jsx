import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const initialStudents = [
  { id: 1, name: 'Олександр', language: 'JavaScript', skillLevel: 'просунутий', email: "example_1@expl.com", age: 16 },
  { id: 2, name: 'Марія', language: 'Python', skillLevel: 'середній', email: "example_2@expl.com", age: 14},
  { id: 3, name: 'Іван', language: 'Java', skillLevel: 'початківець', email: "example_3@expl.com", age: 21},
];

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
    if (savedStudents.length > 0) {
      setStudents(savedStudents);
    } else {
      setStudents(initialStudents);
      localStorage.setItem('students', JSON.stringify(initialStudents));
    }
  }, []);

  const handleRemove = (id) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(filterText.toLowerCase()) ||
    student.language.toLowerCase().includes(filterText.toLowerCase()) ||
    student.skillLevel.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="list-container">
      <h2>Список учнів</h2>
      <input
        type="text"
        placeholder="Фільтрувати за ім'ям, мовою або рівнем..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />
      <div className="list-items">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(student => (
            <div key={student.id} className="list-item">
              <span>{student.name} - {student.language} ({student.skillLevel})</span>
              <button onClick={() => handleRemove(student.id)}>Видалити</button>
            </div>
          ))
        ) : (
          <p>Не знайдено учнів, що відповідають фільтру.</p>
        )}
      </div>
    </div>
  );
};

export default StudentList;