import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * uploadOnCloudinary accepts either:
 * - a local file path string
 * - a Buffer (from multer memoryStorage)
 * Returns secure_url string or null on failure.
 */
const uploadOnCloudinary = async (input, options = {}) => {
  try {
    if (!input) return null;

    // If input is a Buffer, use upload_stream
    if (Buffer.isBuffer(input)) {
      return await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: options.folder || 'lms_uploads', resource_type: options.resource_type || 'auto' },
          (err, result) => {
            if (err) return reject(err);
            resolve(result?.secure_url || result?.url || null);
          }
        );
        stream.end(input);
      });
    }

    // Otherwise assume it's a file path
    const result = await cloudinary.uploader.upload(input, {
      folder: options.folder || "lms_uploads",
      resource_type: options.resource_type || "auto",
    });

    // remove local file if exists
    try {
      if (fs.existsSync(input)) fs.unlinkSync(input);
    } catch (e) {
      console.warn("Failed to unlink local file:", e.message);
    }

    return result.secure_url || result.url || null;
  } catch (error) {
    // cleanup local file if any
    try {
      if (typeof input === "string" && fs.existsSync(input)) fs.unlinkSync(input);
    } catch (e) {
      console.warn("Cleanup failed:", e.message);
    }
    console.error("Cloudinary upload error:", error);
    return null;
  }
};

export default uploadOnCloudinary;
