import createHttpError from 'http-errors';
import { User } from '../models/user.js';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const updateUserAvatar = async (req, res) => {
  // 1. Перевіряємо, чи прийшов файл
  if (!req.file) {
    throw createHttpError(400, 'No file');
  }

  // 2. Відправляємо файл (buffer) у Cloudinary.
  // req.user._id ми отримуємо з мідлвара authenticate
  const uploadResult = await saveFileToCloudinary(
    req.file.buffer,
    req.user._id.toString(),
  );

  // 3. Cloudinary повертає нам безпечне посилання на зображення (secure_url)
  const avatarUrl = uploadResult.secure_url;

  // 4. Оновлюємо поле avatar у користувача в базі даних
  await User.findByIdAndUpdate(
    req.user._id,
    { avatar: avatarUrl },
    { returnDocument: 'after' },
  );

  // 5. Повертаємо клієнту успішну відповідь з посиланням
  res.status(200).json({ url: avatarUrl });
};
