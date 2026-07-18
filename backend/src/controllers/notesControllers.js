import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });  //-1 displays the newest Note first
    res.status(200).json(notes);
  } catch (error) {
    console.error('Error in getAllNotes controller', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export async function getNoteById(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found!" });
    res.json(note);
  } catch (error) {
    console.error("Error in getNoteById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const createNote = async (req, res) => {   //POST. to create a new Note, user must parse the title and the content.
  try {
    const { title, content } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const note = new Note({ title: title, content: content || '' });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error('Error in createNote controller', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export async function updateNote(req, res) {  //PUT
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title: title, content: content },
      { new: true, runValidators: true }
    );
    updatedNote.save();
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" })
    }
    res.status(201).json(updatedNote);
  } catch (error) {
    console.error('Error in updateNote controller', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export async function deleteNote(req, res) {
  try {
    const { id } = req.params;
    // this extracts the id from the URL
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    return res.status(200).json({ success: true, message: "Note deleted successfully" });
  } catch (error) {
    console.error('Error in deleteNote controller', error);
    res.status(500).json({ message: "Internal server error" });
  }
}