const cloudinary = require("../config/cloudinary");

const uploadBuffer = (buffer, folder) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(result);
      }
    );

    stream.end(buffer);
  });

const uploadImages = async (files, folder = "mahalaxmi-furniture/products") => {
  const uploads = files.map((file) => uploadBuffer(file.buffer, folder));
  const results = await Promise.all(uploads);
  return results.map((result) => result.secure_url);
};

module.exports = { uploadImages };
