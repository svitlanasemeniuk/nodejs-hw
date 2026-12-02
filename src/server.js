import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import notesRouter from './routes/notesRoutes.js';
import { errors } from 'celebrate';
import authRouter from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Базові мідлвари (middleware)
app.use(cookieParser());
app.use(logger);
app.use(cors());
app.use(express.json());

// 2. Підключаємо маршрути нотаток

app.use('/auth', authRouter);
app.use(notesRouter);

// 3. Обробка помилок 404 та 500 (завжди після маршрутів!)
app.use(notFoundHandler);

app.use(errors()); // Додаємо middleware для обробки помилок celebrate
app.use(errorHandler);

// 4. Підключення до MongoDB та запуск сервера
await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
