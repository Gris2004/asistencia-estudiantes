import mongoose from 'mongoose';
import studentSchema from '../schemas/studentSchema.mjs';

const studentModel = mongoose.model('student', studentSchema);

export default studentModel;
