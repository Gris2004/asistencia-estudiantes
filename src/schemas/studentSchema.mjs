import mongoose from 'mongoose';

const studentSchema = mongoose.Schema({
    name_student: {
        type:String,
        required:true
    },
    status_student: {
        type:Boolean,
        default:false
    },
    photo_student: {
        type:String,
        required:true
    }
});

export default studentSchema;
