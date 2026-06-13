import { Router } from 'express';
import StudentService from '../services/studentService.mjs'

const router = Router();

router.get('/students', async (req, res) => {
    try {
        const students = await StudentService.getAllStudents();

        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({
            message: 'Error al obtener estudiantes',
            error: err.message
        });
    }
});

router.post('/students', async (req, res) => {
    try {
        const student = await StudentService.createStudent(req.body);

        res.status(201).json(student);
    } catch (err) {
        res.status(500).json({
            message: 'Error al crear estudiante',
            error: err.message
        });
    }
});

router.put('/students/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const student = await StudentService.updateStatus(id, status);

        res.status(200).json(student);
    } catch (err) {
        res.status(500).json({
            message: 'Error al actualizar estado',
            error: err.message
        });
    }
});

export default router;
