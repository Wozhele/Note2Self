import express from 'express';
import { getAllNotes, createNote, updateNote, deleteNote, getNoteById } from '../controllers/notesControllers.js';  // add .js !!

const router = express.Router();

//endpoint lets the client interact with a specific resource.
router.get('/', getAllNotes);
router.get("/:id", getNoteById);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);  

export default router;



