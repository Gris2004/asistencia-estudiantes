import { Router } from 'express';

const router = Router();

//get students
router.get('/students', (req, res) => {
    console.log("get sudents");
});

//change status
router.post('/changeStatus', (req, res) => {
    console.log("change status");
});

export default router;
