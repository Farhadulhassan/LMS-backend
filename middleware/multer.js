import multer from "multer";

// Use memory storage (no disk writes) — works better on serverless platforms
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (!file || !file.mimetype) return cb(new Error("Invalid file"), false);
  if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb(new Error("Only images or videos allowed!"), false);
  }
};

// Increase limits for video uploads (100MB)
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter,
});

export default upload;
