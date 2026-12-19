
import { useState, useEffect } from 'react';
import './App.css';
import AddStudent from './pages/AddStudent';
import AllStudents from './pages/AllStudents';
function App() {
  const [page, setPage] = useState('Dashboard');
  useEffect(() => {
    useEffect(() => {
  localStorage.setItem('students', JSON.stringify(students));
}, [students]);
  const savedStudents = localStorage.getItem('students');

  if (savedStudents) {
    setStudents(JSON.parse(savedStudents));
  }
}, []);
const [students, setStudents] = useState([]);
function deleteStudent(id) {
  setStudents(students.filter(student => student.id !== id));
}

function editStudent(student) {
  const newName = prompt("Enter new student name:", student.name);

  if (newName) {
    setStudents(
      students.map(s =>
        s.id === student.id ? { ...s, name: newName } : s
      )
    );
  }
}
  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>StudentHub</h2>

        <ul>
          <li
  className={page === 'Dashboard' ? 'active' : ''}
  onClick={() => setPage('Dashboard')}
>
  Dashboard
</li>
          <li
  className={page === 'Add Student' ? 'active' : ''}
  onClick={() => setPage('Add Student')}
>
  Add Student
</li>
          <li
  className={page === 'All Students' ? 'active' : ''}
  onClick={() => setPage('All Students')}
>
  All Students
</li>
          <li
  className={page === 'About' ? 'active' : ''}
  onClick={() => setPage('About')}
>
  About
</li>
          <li
  className={page === 'Contact' ? 'active' : ''}
  onClick={() => setPage('Contact')}
>
  Contact
 </li>
        </ul>
      </div>

      <div className="main-content">

        {page === 'Dashboard' && (
          <>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Welcome to Student Management System
            </p>

            <div className="cards">
              <div className="card">
                <h3>Total Students</h3>
                <h2>{students.length}</h2>
              </div>

              <div className="card">
                <h3>Active Students</h3>
                <h2>{students.filter(student => student.status === 'Active').length}</h2>
              </div>

              <div className="card">
                <h3>Inactive Students</h3>
                <h2>{students.filter(student => student.status === 'Inactive').length}</h2>
              </div>
            </div>
          </>
        )}

        {page === 'Add Student' && <AddStudent onAddStudent={(student) => setStudents([...students, student])} />}

        {page === 'All Students' && (
  <AllStudents
    students={students}
    onDeleteStudent={deleteStudent}
    onEditStudent={editStudent}
  />
)}

        {page === 'About' && (
  <div className="student-form">
    <h1>About StudentHub</h1>
    <p>
      StudentHub is a Student Management System.
      It helps administrators manage student records easily.
    </p>
    <p>
      Users can add, view, search, edit and delete student records.
    </p>
  </div>
)}

        {page === 'Contact' && (
  <div className="student-form">
    <h1>Contact Us</h1>
    <p>For any questions or information, contact us.</p>

    <p><strong>Project:</strong> StudentHub</p>
    <p><strong>Email:</strong> studenthub@gmail.com</p>
    <p><strong>Address:</strong> Pakistan</p>
  </div>
)}

      </div>
    </div>
  );
}

export default App;
