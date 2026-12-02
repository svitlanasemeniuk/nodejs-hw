import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import userRoutes from './routes/userRoutes.js';

import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import notesRoutes from './routes/notesRoutes.js';
import { errors } from 'celebrate';
import authRoutes from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Базові мідлвари (middleware)
app.use(cookieParser());
app.use(logger);
app.use(cors());
app.use(express.json());
app.use(userRoutes);

// 2. Підключаємо маршрути нотаток

app.use('/auth', authRoutes);
app.use(notesRoutes);

// 3. Обробка помилок 404 та 500 (завжди після маршрутів!)
app.use(notFoundHandler);

app.use(errors()); // Додаємо middleware для обробки помилок celebrate
app.use(errorHandler);

// 4. Підключення до MongoDB та запуск сервера
await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
