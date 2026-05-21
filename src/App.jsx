import React, { useState } from 'react';
import './App.css';

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=120&h=120&fit=crop';

function App() {
  const [showModal, setShowModal] = useState(false);
  const [course, setCourse] = useState({
    name: 'Web Development Bootcamp',
    instructor: 'Dr. Sarah Johnson',
    duration: '6 weeks',
    level: 'Intermediate',
    category: 'Frontend',
    startDate: '2026-06-15',
    seats: '30'
  });
  const [formData, setFormData] = useState({
    courseName: '',
    instructorName: '',
    duration: '',
    level: '',
    category: '',
    startDate: '',
    seats: ''
  });
  const [errors, setErrors] = useState({});

  const fields = [
    { name: 'courseName', label: 'Course Name', placeholder: 'e.g., Advanced React Patterns', type: 'text', validation: val => !val.trim() ? 'Course name is required' : '' },
    { name: 'instructorName', label: 'Instructor Name', placeholder: 'e.g., Dr. Jane Smith', type: 'text', validation: val => !val.trim() ? 'Instructor name is required' : '' },
    { name: 'duration', label: 'Duration (must contain a number)', placeholder: 'e.g., 6 weeks, 10 hours, 3 months', type: 'text', validation: val => !val.trim() ? 'Duration is required' : !/^.*\d+.*$/.test(val) ? 'Duration must contain a number' : '' },
    { name: 'level', label: 'Level', placeholder: 'e.g., Beginner, Intermediate, Advanced', type: 'text', validation: val => !val.trim() ? 'Level is required' : '' },
    { name: 'category', label: 'Category', placeholder: 'e.g., Frontend, Backend, DevOps', type: 'text', validation: val => !val.trim() ? 'Category is required' : '' },
    { name: 'startDate', label: 'Start Date', placeholder: '', type: 'date', validation: val => !val.trim() ? 'Start date is required' : '' },
    { name: 'seats', label: 'Seats Available', placeholder: 'e.g., 25', type: 'number', validation: val => !val.trim() ? 'Seats are required' : Number(val) <= 0 ? 'Seats must be greater than 0' : '' }
  ];

  const metaData = [
    { icon: <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>, text: course.instructor, className: 'instructor-name' },
    { icon: <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, text: course.duration, className: 'duration-text' },
    { icon: <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>, text: course.category, className: 'category-text' },
    { icon: <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, text: `Starts: ${course.startDate}`, className: 'start-date-text' },
    { icon: <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, text: `${course.seats} seats`, className: 'seats-text' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    fields.forEach(field => {
      const error = field.validation(formData[field.name]);
      if (error) newErrors[field.name] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCourse({
        name: formData.courseName,
        instructor: formData.instructorName,
        duration: formData.duration,
        level: formData.level,
        category: formData.category,
        startDate: formData.startDate,
        seats: formData.seats
      });
      setFormData({ courseName: '', instructorName: '', duration: '', level: '', category: '', startDate: '', seats: '' });
      setShowModal(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setFormData({ courseName: '', instructorName: '', duration: '', level: '', category: '', startDate: '', seats: '' });
    setErrors({});
  };

  return (
    <div className='fullpart'>

      <div className="backgroundpart">
        <div className="contentcard">
          <div className="course-content">
            <img src={DEFAULT_AVATAR} alt={course.name} className="course-image" onError={(e) => e.target.src = DEFAULT_AVATAR} />
            <div className="course-info">
              <div className="course-pill">{course.level}</div>
              <h3 className="course-name">{course.name}</h3>
              <div className="course-meta">
                {metaData.map((item, index) => (
                  <div key={index} className="meta-item">
                    {item.icon}
                    <span className={item.className}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="buttonpart">
        <button onClick={() => setShowModal(true)} className='addcoursebutton'>
          <svg className="plus-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
          Add New Course
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className='modal-header'>
              <h3 className='modal-title'>Create New Course</h3>
              <button type="button" className='closebutton' onClick={handleCancel}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              {fields.map(field => (
                <div key={field.name} className="form-group">
                  <label>{field.label}</label>
                  <input type={field.type} name={field.name} value={formData[field.name]} onChange={handleInputChange} placeholder={field.placeholder} className={errors[field.name] ? 'error-input' : ''} />
                  {errors[field.name] && <span className="error-message">{errors[field.name]}</span>}
                </div>
              ))}
              <div className="form-buttons">
                <button type="submit" className='submitbtn'>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  Create Course
                </button>
                <button type="button" className='cancelbtn' onClick={handleCancel}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;