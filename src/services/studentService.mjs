import Student from "../models/Students.mjs";

export const updateStatus = async (id, status) => {
    return await Student.findByIdAndUpdate(
        id,
        { status },
        { new: true }
    );
};
