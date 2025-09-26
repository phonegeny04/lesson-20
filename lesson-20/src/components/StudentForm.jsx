import React, { useState, useEffect } from 'react';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    language: 'JavaScript',
    skillLevel: 'початківець',
    comments: '',
  });

  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [canAddToList, setCanAddToList] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('studentData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
      setMessage('Дані завантажено для редагування.');
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setCanAddToList(false);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Ім'я не може бути порожнім.";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Введіть валідний email.";
    }
    if (formData.age < 8 || formData.age > 65) newErrors.age = "Вік повинен бути від 8 до 65 років.";
    if (formData.comments.length > 200) newErrors.comments = "Коментарі не можуть бути довшими за 200 символів.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem('studentData', JSON.stringify(formData));
      setMessage('Дані успішно збережено!');
      setCanAddToList(true);
    } else {
      setMessage('Будь ласка, виправте помилки у формі.');
      setCanAddToList(false);
    }
  };

  const handleAddToList = () => {
    const savedData = localStorage.getItem('studentData');
    if (savedData) {
      const newStudent = { ...JSON.parse(savedData), id: Date.now() };
      const students = JSON.parse(localStorage.getItem('students') || '[]');
      localStorage.setItem('students', JSON.stringify([...students, newStudent]));
      setMessage('Учня успішно додано до списку!');
      setCanAddToList(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Форма реєстрації учня</h2>
      <form onSubmit={handleSubmit}>
        <div><label>Ім'я:</label><input type="text" name="name" value={formData.name} onChange={handleChange} />{errors.name && <p className="error">{errors.name}</p>}</div>
        <div><label>Email:</label><input type="email" name="email" value={formData.email} onChange={handleChange} />{errors.email && <p className="error">{errors.email}</p>}</div>
        <div><label>Вік:</label><input type="number" name="age" value={formData.age} onChange={handleChange} />{errors.age && <p className="error">{errors.age}</p>}</div>
        <div><label>Бажана мова:</label><select name="language" value={formData.language} onChange={handleChange}>
          <option>JavaScript</option><option>Python</option><option>Java</option><option>Інші</option></select></div>
        <div><label>Рівень навичок:</label><select name="skillLevel" value={formData.skillLevel} onChange={handleChange}>
          <option>початківець</option><option>середній</option><option>просунутий</option></select></div>
        <div><label>Коментарі:</label><textarea name="comments" value={formData.comments} onChange={handleChange}></textarea>{errors.comments && <p className="error">{errors.comments}</p>}</div>
        <div className="button-group"><button type="submit">Зберегти</button></div>
      </form>
      {message && <p className="message">{message}</p>}
      {canAddToList && (
        <div className="add-to-list-message">
          <p>Тепер ви можете додати учня до списку.</p>
          <button onClick={handleAddToList}>Додати до списку</button>
        </div>
      )}
    </div>
  );
};

export default StudentForm;