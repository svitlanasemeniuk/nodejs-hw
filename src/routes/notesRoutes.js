import { Router } from 'express';
import { celebrate } from 'celebrate'; // Імпортуємо celebrate[cite: 12]
import {
  getAllNotes,
  getNoteById,
  createNote,
  deleteNote,
  updateNote,
} from '../controllers/notesController.js';
import {
  getAllNotesSchema,
  noteIdSchema,
  createNoteSchema,
  updateNoteSchema,
} from '../validations/notesValidation.js';
import { authenticate } from '../middleware/authenticate.js';

const routes = Router();
routes.use(authenticate); // Додаємо middleware для аутентифікації до всіх маршрутів /notes
// Застосовуємо celebrate як middleware для кожного маршруту[cite: 12]
routes.get('/', celebrate(getAllNotesSchema), getAllNotes);
routes.get('/:noteId', celebrate(noteIdSchema), getNoteById);
routes.post('/', celebrate(createNoteSchema), createNote);
routes.delete('/:noteId', celebrate(noteIdSchema), deleteNote);
routes.patch('/:noteId', celebrate(updateNoteSchema), updateNote);

export default routes;
