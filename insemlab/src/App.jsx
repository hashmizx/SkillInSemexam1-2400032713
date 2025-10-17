import React, { useState } from 'react';
const AttendanceTracker = () => {
  // Sample list of students
  const students = [
    'Alice',
    'Bob',
    'Charlie',
    'David',
    'Eva'
  ];

  // State to track which students are present
  const [presentStudents, setPresentStudents] = useState({});

  // Handler for checkbox toggle
  const handleCheckboxChange = (student) => {
    setPresentStudents(prevState => ({
      ...prevState,
      [student]: !prevState[student] // toggle present/absent
    }));
  };

  // Count total present students
  const totalPresent = Object.values(presentStudents).filter(Boolean).length;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Attendance Tracker</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map(student => (
          <li key={student} style={{ marginBottom: '8px' }}>
            <label>
              <input
                type="checkbox"
                checked={presentStudents[student] || false}
                onChange={() => handleCheckboxChange(student)}
              />{' '}
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h3>Total Present: {totalPresent}</h3>
    </div>
  );
};

export default AttendanceTracker;