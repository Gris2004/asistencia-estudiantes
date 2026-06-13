import studentModel from "../models/student.mjs";

class StudentService {

    async createStudent(studentData) {
        try {
            const student = await studentModel.create(studentData);
            return student;
        } catch (err) {
            throw err;
        }
    }

    async getAllStudents() {
        try {
            const students = await studentModel.find();
            return students;
        } catch (err) {
            throw err;
        }
    }

    async updateStatus(id, status) {
        try {
            const student = await studentModel.findByIdAndUpdate(
                id,
                {
                    status_student: status
                },
                {
                    new: true
                }
            );

            return student;
        } catch (err) {
            throw err;
        }
    }
}

export default new StudentService();
