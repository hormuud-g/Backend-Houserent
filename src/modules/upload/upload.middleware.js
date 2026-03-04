const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure 'uploads' folder exists
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// .single('file') means Postman 'Key' must be 'file'
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 1024 * 1024 * 5 } // Limit 5MB
}).single('file');

module.exports = upload;