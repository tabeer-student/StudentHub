
function AddStudent({ onAddStudent }) {
  function handleSubmit(event) {
    event.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: event.target.name.value,
      email: event.target.email.value,
      course: event.target.course.value,
      status: 'Active'
    };

    onAddStudent(newStudent);

    event.target.reset();

    alert('Student added successfully!');
  }

  return (
    <div className="student-form">
      <h1>Add New Student</h1>
      <p>Enter student information below</p>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input
          name="name"
          type="text"
          placeholder="Enter student name"
          required
        />

        <label>Email Address</label>
        <input
          name="email"
          type="email"
          placeholder="Enter email address"
          required
        />

        <label>Course</label>
        <input
          name="course"
          type="text"
          placeholder="Enter course name"
          required
        />
<label>Status</label>
<select name="status">
  <option value="Active">Active</option>
  <option value="Inactive">Inactive</option>
</select>
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;
