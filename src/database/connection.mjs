import mongoose from 'mongoose';

async function connectDB(){
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/asistencia');
        console.log('connection succesfuly');
    } catch (err) {
        console.log("Error message: ");
        console.error(err);
        process.exit(1);
    }
}

export default connectDB;
