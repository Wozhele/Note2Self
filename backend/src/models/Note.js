import mongoose from 'mongoose';

const notesSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String }
    },
    { timestamps: true } // 
    // 2nd args to Schema(). output - createdAtDate and updatedAtDate. 
    // mongoose.Schema(object, [object]) 
);
const Note = mongoose.model('Note', notesSchema);

export default Note;