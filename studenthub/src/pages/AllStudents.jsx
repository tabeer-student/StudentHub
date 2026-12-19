import { useState } from 'react';
function AllStudents({ students, onDeleteStudent, onEditStudent }) {
  const [search, setSearch] = useState('');

const filteredStudents = students.filter(student =>
  student.name.toLowerCase().includes(search.toLowerCase()) ||
  student.email.toLowerCase().includes(search.toLowerCase())
);
    return (
    <div>
      <h1>All Students</h1>
<input
  type="text"
  placeholder="Search by name or email..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: '12px',
    width: '300px',
    marginTop: '15px',
    marginBottom: '15px'
  }}
/>
      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.status}</td>

                <td>
                  <button onClick={() => onEditStudent(student)}>
                    Edit
                  </button>

                  <button onClick={() => onDeleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllStudents;