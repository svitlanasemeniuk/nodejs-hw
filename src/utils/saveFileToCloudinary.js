import { v2 as cloudinary } from 'cloudinary';

// Налаштовуємо Cloudinary, використовуючи ключі з .env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveFileToCloudinary = (fileBuffer, userId) => {
  return new Promise((resolve, reject) => {
    // Вказуємо папку avatars і додаємо ID користувача
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'avatars',
        public_id: userId,
        resource_type: 'image',
        overwrite: true,
        unique_filename: false,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result); // result.secure_url — посилання
        }
      },
    );

    // Запускаємо передачу файлу з буфера пам'яті
    uploadStream.end(fileBuffer);
  });
};
