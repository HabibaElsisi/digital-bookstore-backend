const multer = require("multer");
const path = require("path");
const { BadRequestError } = require("./error");

// Define storage with diskStorage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, "../uploads");
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = `file-${Date.now()}${ext}`;
    cb(null, uniqueName); // Rename file to prevent conflicts
  },
});

// Define file filter for validation
const fileFilter = (req, file, cb) => {
  // Added .csv to allowed extensions
  const allowedExtensions = [".csv"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (!allowedExtensions.includes(ext)) {
    return cb(new BadRequestError(`File with ${ext} extension is not allowed.`));
  }
  cb(null, true);
};

// Set up Multer
const upload = multer({
  storage: storage, 
  fileFilter: fileFilter,
});

module.exports = upload.single("file"); 
