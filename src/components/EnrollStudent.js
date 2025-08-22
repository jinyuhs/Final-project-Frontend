import React, { useEffect, useState } from 'react';
import { getStudents, updateStudent } from '../services/studentService';
import { getSections } from '../services/sectionService';

function EnrollStudent() {
  const [students, setStudents] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedSections, setSelectedSections] = useState([]);

  useEffect(() => {
    getStudents().then(res => setStudents(res.data));
    getSections().then(res => setSections(res.data));
  }, []);

  const handleSectionChange = (e) => {
    const value = parseInt(e.target.value);
    if (e.target.checked) {
      setSelectedSections([...selectedSections, value]);
    } else {
      setSelectedSections(selectedSections.filter(id => id !== value));
    }
  };

  const handleEnroll = () => {
    if (!selectedStudentId) {
      alert("Select a student first!");
      return;
    }

    const student = students.find(s => s.id === parseInt(selectedStudentId));
    const updatedStudent = {
      ...student,
      sections: selectedSections.map(id => ({ id })),
    };

    updateStudent(selectedStudentId, updatedStudent)
      .then(() => alert("Enrollment successful"))
      .catch(() => alert("Enrollment failed"));
  };

  return (
    <div className="container">
      <h2>Enroll Student in Sections</h2>

      <div className="mb-3">
        <label>Select Student:</label>
        <select
          className="form-select"
          value={selectedStudentId}
          onChange={e => setSelectedStudentId(e.target.value)}
        >
          <option value="">-- Select Student --</option>
          {students.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Select Sections:</label>
        {sections.map(section => (
          <div key={section.id} className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id={`section-${section.id}`}
              value={section.id}
              onChange={handleSectionChange}
            />
            <label htmlFor={`section-${section.id}`} className="form-check-label">
              Section {section.id} - Course: {section.course?.name || 'N/A'}
            </label>
          </div>
        ))}
      </div>

      <button className="btn btn-primary mt-3" onClick={handleEnroll}>
        Enroll
      </button>
    </div>
  );
}

export default EnrollStudent;
