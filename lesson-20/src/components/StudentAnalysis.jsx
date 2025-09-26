import React, { useState, useEffect } from 'react';

const StudentAnalysis = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
    setStudents(savedStudents);
  }, []);

  const calculateScore = (student) => {
    let score = 0;
    switch (student.skillLevel) {
      case 'початківець': score = 1; break;
      case 'середній': score = 2; break;
      case 'просунутий': score = 3; break;
      default: score = 0;
    }
    if (student.language === 'JavaScript') { score += 1; }
    return score;
  };

  return (
    <div className="analysis-container">
      <h2>Аналіз рейтингу учнів</h2>
      <div className="analysis-result">
        {students.length > 0 ? (
          students.map((student) => (
            <div key={student.id} className="student-card">
              <h3>{student.name}</h3>
              <p>Email: <span className="value-box">{student.email}</span></p>
              <p>Вік: <span className="value-box">{student.age}</span></p>
              <p>Мова: <span className="value-box language-box">{student.language}</span></p>
              <p>Рівень: <span className="value-box skill-level-box">{student.skillLevel}</span></p>
              <p>Рейтинг: <span className="value-box score-box">{calculateScore(student)}</span></p>
            </div>
          ))
        ) : (
          <p>Немає даних для аналізу. Будь ласка, додайте учнів через форму.</p>
        )}
      </div>
    </div>
  );
};

export default StudentAnalysis;