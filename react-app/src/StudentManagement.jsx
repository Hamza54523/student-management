import { useState } from "react";

const initialStudents = [
  { id: 1, name: "Ali Ahmed", roll: "101", class: "10th", marks: 85 },
  { id: 2, name: "Sara Khan", roll: "102", class: "9th", marks: 92 },
  { id: 3, name: "Usman Tariq", roll: "103", class: "10th", marks: 78 },
];

const emptyForm = { name: "", roll: "", class: "", marks: "" };

export default function StudentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [nextId, setNextId] = useState(4);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // CREATE
  const handleAdd = () => {
    if (!form.name || !form.roll || !form.class || !form.marks) {
      alert("Please fill all fields!");
      return;
    }
    const newStudent = { id: nextId, ...form, marks: Number(form.marks) };
    setStudents([...students, newStudent]);
    setNextId(nextId + 1);
    setForm(emptyForm);
    setShowForm(false);
  };

  // READ (with search filter)
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.includes(search)
  );

  // UPDATE - open form with existing data
  const handleEdit = (student) => {
    setEditId(student.id);
    setForm({
      name: student.name,
      roll: student.roll,
      class: student.class,
      marks: student.marks,
    });
    setShowForm(true);
  };

  // UPDATE - save
  const handleUpdate = () => {
    if (!form.name || !form.roll || !form.class || !form.marks) {
      alert("Please fill all fields!");
      return;
    }
    setStudents(
      students.map((s) =>
        s.id === editId ? { ...s, ...form, marks: Number(form.marks) } : s
      )
    );
    setEditId(null);
    setForm(emptyForm);
    setShowForm(false);
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // Cancel form
  const handleCancel = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Title */}
        <h1 style={styles.title}>🎓 Student Management System</h1>
        <p style={styles.subtitle}>Total Students: {students.length}</p>

        {/* Search + Add Button */}
        <div style={styles.topBar}>
          <input
            style={styles.searchInput}
            placeholder="Search by name or roll no..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {!showForm && (
            <button
              style={styles.addBtn}
              onClick={() => {
                setEditId(null);
                setForm(emptyForm);
                setShowForm(true);
              }}
            >
              + Add Student
            </button>
          )}
        </div>

        {/* FORM */}
        {showForm && (
          <div style={styles.formBox}>
            <h2 style={styles.formTitle}>
              {editId ? "✏️ Edit Student" : "➕ Add New Student"}
            </h2>

            <div style={styles.formRow}>
              <div style={styles.field}>
                <label style={styles.label}>Student Name</label>
                <input
                  style={styles.input}
                  name="name"
                  placeholder="e.g. Ali Ahmed"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Roll Number</label>
                <input
                  style={styles.input}
                  name="roll"
                  placeholder="e.g. 101"
                  value={form.roll}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Class</label>
                <input
                  style={styles.input}
                  name="class"
                  placeholder="e.g. 10th"
                  value={form.class}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Marks</label>
                <input
                  style={styles.input}
                  name="marks"
                  type="number"
                  placeholder="e.g. 85"
                  value={form.marks}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={styles.formButtons}>
              <button style={styles.cancelBtn} onClick={handleCancel}>
                Cancel
              </button>
              <button
                style={styles.saveBtn}
                onClick={editId ? handleUpdate : handleAdd}
              >
                {editId ? "Update Student" : "Save Student"}
              </button>
            </div>
          </div>
        )}

        {/* TABLE */}
        <div style={styles.tableBox}>
          {filteredStudents.length === 0 ? (
            <p style={styles.noData}>No students found.</p>
          ) : (
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Roll No</th>
                  <th style={styles.th}>Class</th>
                  <th style={styles.th}>Marks</th>
                  <th style={styles.th}>Grade</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s, i) => (
                  <tr key={s.id} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                    <td style={styles.td}>{i + 1}</td>
                    <td style={{ ...styles.td, fontWeight: 600 }}>{s.name}</td>
                    <td style={styles.td}>{s.roll}</td>
                    <td style={styles.td}>{s.class}</td>
                    <td style={styles.td}>{s.marks}</td>
                    <td style={styles.td}>
                      <span style={getGradeStyle(s.marks)}>
                        {getGrade(s.marks)}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <button style={styles.editBtn} onClick={() => handleEdit(s)}>
                        Edit
                      </button>
                      <button style={styles.deleteBtn} onClick={() => handleDelete(s.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

// Grade logic
function getGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  return "F";
}

function getGradeStyle(marks) {
  const base = {
    padding: "3px 10px",
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 600,
  };
  if (marks >= 90) return { ...base, background: "#dcfce7", color: "#15803d" };
  if (marks >= 80) return { ...base, background: "#d1fae5", color: "#065f46" };
  if (marks >= 70) return { ...base, background: "#fef9c3", color: "#854d0e" };
  if (marks >= 60) return { ...base, background: "#ffedd5", color: "#9a3412" };
  return { ...base, background: "#fee2e2", color: "#991b1b" };
}

// Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0f4f8",
    padding: "30px 16px",
    fontFamily: "Segoe UI, sans-serif",
  },
  container: {
    maxWidth: 900,
    margin: "0 auto",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: 700,
    color: "#1e3a5f",
    margin: 0,
  },
  subtitle: {
    textAlign: "center",
    color: "#64748b",
    marginBottom: 20,
    fontSize: 14,
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    outline: "none",
  },
  addBtn: {
    background: "#1e3a5f",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  formBox: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  formTitle: {
    margin: "0 0 16px",
    fontSize: 18,
    color: "#1e3a5f",
    fontWeight: 700,
  },
  formRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 14,
    marginBottom: 16,
  },
  field: { display: "flex", flexDirection: "column", gap: 5 },
  label: { fontSize: 13, fontWeight: 500, color: "#475569" },
  input: {
    padding: "9px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    fontSize: 14,
    outline: "none",
  },
  formButtons: {
    display: "flex",
    gap: 10,
    justifyContent: "flex-end",
  },
  saveBtn: {
    background: "#1e3a5f",
    color: "#fff",
    border: "none",
    padding: "9px 20px",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
  },
  cancelBtn: {
    background: "#e2e8f0",
    color: "#374151",
    border: "none",
    padding: "9px 20px",
    borderRadius: 8,
    fontSize: 14,
    cursor: "pointer",
  },
  tableBox: {
    background: "#fff",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { background: "#1e3a5f" },
  th: {
    padding: "12px 14px",
    textAlign: "left",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
  },
  td: {
    padding: "12px 14px",
    fontSize: 14,
    color: "#1e293b",
    borderBottom: "1px solid #f1f5f9",
  },
  rowEven: { background: "#fff" },
  rowOdd: { background: "#f8fafc" },
  editBtn: {
    background: "#fef3c7",
    color: "#92400e",
    border: "none",
    padding: "5px 12px",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
    marginRight: 6,
    fontWeight: 500,
  },
  deleteBtn: {
    background: "#fee2e2",
    color: "#991b1b",
    border: "none",
    padding: "5px 12px",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
    fontWeight: 500,
  },
  noData: {
    textAlign: "center",
    padding: 40,
    color: "#94a3b8",
    fontSize: 15,
  },
};
