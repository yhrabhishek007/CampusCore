
import axios from "axios";

// Spring Boot backend base URL
const API_BASE_URL = "http://localhost:9988/student";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all students
export const getAllStudents = async () => {
  const response = await api.get("/getAllStudents");
  return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
  const response = await api.get(`/getStudent/${id}`);
  return response.data;
};

// Search students by first name
export const searchStudentByFirstName = async (firstName) => {
  const response = await api.get(
    `/getStudent/fname/${encodeURIComponent(firstName)}`
  );

  return response.data;
};

// Update student
export const updateStudent = async (id, studentData) => {
  const response = await api.put(`/update/${id}`, studentData);
  return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/delete/${id}`);
  return response.data;
};

// Add student
// We need to confirm your actual POST endpoint.
export const addStudent = async (studentData) => {
  const response = await api.post("/addStudent", studentData);
  return response.data;
};
