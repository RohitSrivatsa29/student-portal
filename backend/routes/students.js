/**
 * Student Routes
 * Defines API endpoints for student resources
 */

const express = require('express');
const router = express.Router();
const {
    getAllStudents,
    getStudentById,
    addStudent,
    deleteStudent,
} = require('../controllers/studentController');

// GET  /api/students       → list all students
router.get('/', getAllStudents);

// GET  /api/students/:id   → get one student
router.get('/:id', getStudentById);

// POST /api/students       → add a new student
router.post('/', addStudent);

// DELETE /api/students/:id → remove a student
router.delete('/:id', deleteStudent);

module.exports = router;
