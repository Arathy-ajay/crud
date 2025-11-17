import React, { useState } from "react";
import "../App.css";

function Crud() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [sclass, setSclass] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRoll, setEditRoll] = useState("");
  const [editClass, setEditClass] = useState("");

  // ADD STUDENT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !roll || !sclass) {
      alert("All fields required");
      return;
    }

    if (students.some((s) => s.roll === roll)) {
      alert("Roll number already exists!");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name,
      roll,
      class: sclass,
    };

    setStudents([...students, newStudent]);
    setName("");
    setRoll("");
    setSclass("");
  };

  // DELETE
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // EDIT START
  const startEdit = (student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditRoll(student.roll);
    setEditClass(student.class);
  };

  // SAVE EDIT
  const saveEdit = () => {
    if (!editName || !editRoll || !editClass) {
      alert("All fields required");
      return;
    }

    if (students.some((s) => s.roll === editRoll && s.id !== editId)) {
      alert("Roll number already exists!");
      return;
    }

    const updated = students.map((s) =>
      s.id === editId
        ? { ...s, name: editName, roll: editRoll, class: editClass }
        : s
    );

    setStudents(updated);
    setEditId(null);
  };

  // SEARCH FILTER
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container container-box">
      <h2 className="text-center mb-4">Student List Management</h2>

      {/* ADD FORM */}
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Roll Number"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Class"
            value={sclass}
            onChange={(e) => setSclass(e.target.value)}
          />
        </div>

        <div className="col-md-1">
          <button className="btn btn-primary w-100">Add</button>
        </div>
      </form>

      {/* SEARCH */}
      <div className="mt-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="mt-4">
        {filteredStudents.length === 0 ? (
          <p className="text-center text-muted">No students found</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll</th>
                <th>Class</th>
                <th style={{ width: "180px" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((s) =>
                editId === s.id ? (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>
                      <input
                        className="form-control"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={editRoll}
                        onChange={(e) => setEditRoll(e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={editClass}
                        onChange={(e) => setEditClass(e.target.value)}
                      />
                    </td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={saveEdit}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditId(null)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ) : (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.roll}</td>
                    <td>{s.class}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => startEdit(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteStudent(s.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Crud;
