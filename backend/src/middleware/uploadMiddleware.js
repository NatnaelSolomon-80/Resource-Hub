const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // e.g. "my-document-161245124124.pdf"
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter (optional: only allow certain types like pdf, docx, etc.)
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /pdf|doc|docx|ppt|pptx|txt|zip|rar|jpg|jpeg|png|webm|mp3|wav|ogg|m4a/;
  const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  // Added audio formats to allow voice memos
  // Some browsers might send different mimetype, so checking extension is usually safer for documents
  
  if (extname) {
    return cb(null, true);
  } else {
    cb(new Error('Error: Only document, image, and audio files are allowed!'));
  }
};

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB file size limit
  fileFilter: fileFilter
});

module.exports = upload;