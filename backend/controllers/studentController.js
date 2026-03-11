/**
 * Student Controller
 * Handles business logic for student-related API operations
 */

// ─── In-memory student data (replace with DB in production) ──────────────────
const students = [
  { id: 1,  name: 'Rahul Sharma',   branch: 'CSE',           year: 2, avatar: 'RS', gpa: '8.4' },
  { id: 2,  name: 'Anita Verma',    branch: 'IT',            year: 4, avatar: 'AV', gpa: '9.1' },
  { id: 3,  name: 'Karan Mehta',    branch: undefined,       year: 1, avatar: 'KM', gpa: '7.8' },
  { id: 4,  name: 'Meera Pillai',   branch: 'ECE',           year: 3, avatar: 'MP', gpa: '8.9' },
  { id: 5,  name: 'Arjun Nair',     branch: 'Mechanical',    year: 4, avatar: 'AN', gpa: '7.5' },
  { id: 6,  name: 'Priya Iyer',     branch: 'Civil',         year: 2, avatar: 'PI', gpa: '9.3' },
  { id: 7,  name: 'Rohan Gupta',    branch: 'CSE',           year: 1, avatar: 'RG', gpa: '8.0' },
  { id: 8,  name: 'Sneha Kulkarni', branch: 'Biotechnology', year: 3, avatar: 'SK', gpa: '8.7' },
];

// ─── Helper: generate 2-letter avatar initials from name ─────────────────────
const makeAvatar = (name) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

// ─── Helper: next available ID ───────────────────────────────────────────────
const nextId = () => (students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1);

/**
 * GET /api/students
 * Returns all student records
 */
const getAllStudents = (req, res) => {
  try {
    setTimeout(() => {
      res.status(200).json({ success: true, count: students.length, data: students });
    }, 300);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch students' });
  }
};

/**
 * GET /api/students/:id
 * Returns a single student by ID
 */
const getStudentById = (req, res) => {
  try {
    const student = students.find((s) => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ success: false, error: 'Student not found' });
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch student' });
  }
};

/**
 * POST /api/students
 * Adds a new student to the in-memory list
 * Body: { name, branch?, year, gpa? }
 */
const addStudent = (req, res) => {
  try {
    const { name, branch, year, gpa } = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }
    const parsedYear = parseInt(year);
    if (!parsedYear || parsedYear < 1 || parsedYear > 4) {
      return res.status(400).json({ success: false, error: 'Year must be between 1 and 4' });
    }

    const newStudent = {
      id:     nextId(),
      name:   name.trim(),
      branch: branch && branch.trim() ? branch.trim() : undefined,
      year:   parsedYear,
      avatar: makeAvatar(name),
      gpa:    gpa && gpa.trim() ? gpa.trim() : 'N/A',
    };

    students.push(newStudent);
    res.status(201).json({ success: true, data: newStudent });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to add student' });
  }
};

/**
 * DELETE /api/students/:id
 * Removes a student by ID
 */
const deleteStudent = (req, res) => {
  try {
    const idx = students.findIndex((s) => s.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ success: false, error: 'Student not found' });
    students.splice(idx, 1);
    res.status(200).json({ success: true, message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete student' });
  }
};

module.exports = { getAllStudents, getStudentById, addStudent, deleteStudent };
