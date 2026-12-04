import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Download,
  Bell,
  ChevronDown,
  Menu,
  X,
  RefreshCw,
} from "lucide-react";

import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

import "./App.css";

const emptyForm = {
  firstName: "",
  lastName: "",
  age: "",
  gender: "",
  email: "",
  phoneNumber: "",
  address: "",
  department: "",
  courseName: "",
  semester: "",
  totalMarks: "",
};

const getStudentId = (student) =>
  student?.id ?? student?.studentId ?? student?.student_id;

const getFullName = (student) =>
  `${student?.firstName ?? ""} ${student?.lastName ?? ""}`.trim() ||
  "Unnamed Student";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllStudents();

      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : Array.isArray(response?.students)
        ? response.students
        : [];

      setStudents(list);
    } catch (err) {
      console.error("Could not load students:", err);
      setError(
        "Unable to load students. Check your Spring Boot server and API URL."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let ignore = false;

  const fetchStudents = async () => {
    try {
      const response = await getAllStudents();

      if (ignore) return;

      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : Array.isArray(response?.students)
        ? response.students
        : [];

      setStudents(list);
      setError("");
    } catch (err) {
      if (ignore) return;

      console.error("Could not load students:", err);
      setError(
        "Unable to load students. Check your Spring Boot server and API URL."
      );
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  fetchStudents();

  return () => {
    ignore = true;
  };
}, []);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return students;

    return students.filter((student) =>
      [
        getFullName(student),
        student.email,
        student.department,
        student.courseName,
        String(getStudentId(student) ?? ""),
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [students, search]);

  const totalStudents = students.length;

  const departments = new Set(
    students.map((student) => student.department).filter(Boolean)
  ).size;

  const averageMarks =
    students.length > 0
      ? (
          students.reduce(
            (sum, student) => sum + Number(student.totalMarks || 0),
            0
          ) / students.length
        ).toFixed(1)
      : "0";

  const openAddModal = () => {
    setEditingStudent(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setForm({
      ...emptyForm,
      ...student,
      age: student.age ?? "",
      semester: student.semester ?? "",
      totalMarks: student.totalMarks ?? "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    setForm(emptyForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);

      const payload = {
        ...form,
        age: Number(form.age),
        semester: Number(form.semester),
        totalMarks: Number(form.totalMarks),
      };

      if (editingStudent) {
        await updateStudent(getStudentId(editingStudent), payload);
        setNotice("Student details updated successfully.");
      } else {
        await addStudent(payload);
        setNotice("Student added successfully.");
      }

      closeModal();
      await loadStudents();
    } catch (err) {
      console.error("Save failed:", err);
      setNotice("Unable to save student. Check your backend endpoint.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (student) => {
    const id = getStudentId(student);

    if (id == null) {
      setNotice("Student ID is missing. Check the API response structure.");
      return;
    }

    const confirmed = window.confirm(
      `Delete ${getFullName(student)} from the student list?`
    );

    if (!confirmed) return;

    try {
      await deleteStudent(id);
      setNotice("Student deleted successfully.");
      await loadStudents();
    } catch (err) {
      console.error("Delete failed:", err);
      setNotice("Unable to delete student.");
    }
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "First Name",
      "Last Name",
      "Email",
      "Department",
      "Course",
      "Semester",
      "Total Marks",
    ];

    const rows = filteredStudents.map((student) => [
      getStudentId(student),
      student.firstName,
      student.lastName,
      student.email,
      student.department,
      student.courseName,
      student.semester,
      student.totalMarks,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={23} />
          </div>
          <div>
            <h2>CampusFlow</h2>
            <span>STUDENT PORTAL</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <button className="nav-item active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>
          <button className="nav-item">
            <Users size={19} />
            <span>Students</span>
            <span className="nav-count">{totalStudents}</span>
          </button>
          <button className="nav-item">
            <GraduationCap size={19} />
            <span>Academics</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need assistance?</strong>
            <p>Contact your portal administrator for help.</p>
          </div>
          <div className="profile">
            <div className="avatar">AD</div>
            <div className="profile-info">
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
            <ChevronDown size={17} />
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Dashboard</strong>
          </div>

          <div className="topbar-right">
            <div className="topbar-date">Student Administration</div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <div className="topbar-avatar">AD</div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Student Dashboard</h1>
              <p className="page-subtitle">
                Manage student records and academic information in one place.
              </p>
            </div>

            <button className="primary-button" onClick={openAddModal}>
              <Plus size={18} />
              Add Student
            </button>
          </div>

          {notice && (
            <div className="notice">
              <span>{notice}</span>
              <button onClick={() => setNotice("")} aria-label="Dismiss">
                <X size={16} />
              </button>
            </div>
          )}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Students</span>
                <div className="stat-icon purple">
                  <Users size={20} />
                </div>
              </div>
              <strong>{totalStudents}</strong>
              <p>Registered student records</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Departments</span>
                <div className="stat-icon blue">
                  <GraduationCap size={20} />
                </div>
              </div>
              <strong>{departments}</strong>
              <p>Departments represented</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Average Marks</span>
                <div className="stat-icon green">
                  <Eye size={20} />
                </div>
              </div>
              <strong>{averageMarks}</strong>
              <p>Average across listed students</p>
            </div>
          </section>

          <section className="students-panel">
            <div className="panel-heading">
              <div>
                <h2>Student Records</h2>
                <p>View, search, and manage student information.</p>
              </div>

              <div className="panel-actions">
                <button className="secondary-button" onClick={exportCSV}>
                  <Download size={17} />
                  Export
                </button>
                <button
                  className="secondary-button"
                  onClick={loadStudents}
                  title="Refresh student list"
                >
                  <RefreshCw size={17} />
                </button>
              </div>
            </div>

            <div className="table-toolbar">
              <div className="search-box">
                <Search size={18} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name, email, department or ID..."
                />
                {search && (
                  <button onClick={() => setSearch("")} aria-label="Clear search">
                    <X size={16} />
                  </button>
                )}
              </div>

              <span className="result-count">
                Showing <strong>{filteredStudents.length}</strong> records
              </span>
            </div>

            {error && (
              <div className="error-banner">
                <span>{error}</span>
                <button onClick={loadStudents}>Try again</button>
              </div>
            )}

            <div className="table-wrapper">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>STUDENT ID</th>
                    <th>DEPARTMENT</th>
                    <th>COURSE</th>
                    <th>SEMESTER</th>
                    <th>MARKS</th>
                    <th className="actions-heading">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="table-state">
                        <div className="loading-spinner" />
                        Loading student records...
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="table-state">
                        <div className="empty-state-icon">
                          <Users size={24} />
                        </div>
                        <strong>No students found</strong>
                        <p>Try a different search or add a student record.</p>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student, index) => {
                      const id = getStudentId(student);

                      return (
                        <tr key={id ?? `student-${index}`}>
                          <td>
                            <div className="student-cell">
                              <div className="student-avatar">
                                {student.firstName?.charAt(0)?.toUpperCase() || "S"}
                              </div>
                              <div className="student-name">
                                <strong>{getFullName(student)}</strong>
                                <span>{student.email || "No email provided"}</span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span className="id-pill">
                              {id ?? "ID unavailable"}
                            </span>
                          </td>

                          <td>{student.department || "—"}</td>
                          <td>{student.courseName || "—"}</td>
                          <td>
                            <span className="semester-pill">
                              {student.semester
                                ? `Semester ${student.semester}`
                                : "—"}
                            </span>
                          </td>
                          <td>
                            <strong className="marks">
                              {student.totalMarks ?? "—"}
                            </strong>
                          </td>

                          <td>
                            <div className="row-actions">
                              <button
                                onClick={() => openEditModal(student)}
                                title="Edit student"
                                aria-label="Edit student"
                              >
                                <Pencil size={16} />
                              </button>
                              <button
                                className="delete-action"
                                onClick={() => handleDelete(student)}
                                title="Delete student"
                                aria-label="Delete student"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>
                Displaying {filteredStudents.length} of {students.length} students
              </span>
              <span className="footer-status">
                <span className="status-dot" />
                Data synced with server
              </span>
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 CampusFlow Student Portal</span>
            <span>Student Administration System</span>
          </footer>
        </section>
      </main>

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <section className="student-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">
                  {editingStudent ? "EDIT RECORD" : "NEW RECORD"}
                </p>
                <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
                <p>
                  Enter the student's details below. Required fields are marked
                  with an asterisk.
                </p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  First Name *
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Last Name *
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Email *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Age
                  <input
                    type="number"
                    name="age"
                    min="1"
                    value={form.age}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Gender
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label>
                  Department
                  <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Course
                  <input
                    name="courseName"
                    value={form.courseName}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Semester
                  <input
                    type="number"
                    name="semester"
                    min="1"
                    value={form.semester}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Total Marks
                  <input
                    type="number"
                    name="totalMarks"
                    min="0"
                    value={form.totalMarks}
                    onChange={handleChange}
                  />
                </label>

                <label className="full-width">
                  Address
                  <textarea
                    name="address"
                    rows="2"
                    value={form.address}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingStudent
                    ? "Save Changes"
                    : "Create Student"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;