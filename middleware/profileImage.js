const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadPath = path.join(__dirname, '../uploads/');

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, uploadPath);
    },

    filename: (req, file, callback) => {
        const filename = Date.now() + path.extname(file.originalname).toLowerCase();
        callback(null, filename);
    }
});

const filefilter = (req, file, callback) => {
    const allowedExtensions = ['.jpg', '.jpeg', '.png'];
    const allowedMimeTypes = ['image/jpeg', 'image/png'];

    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedExtensions.includes(ext) && allowedMimeTypes.includes(file.mimetype)) {
        callback(null, true);
    } else {
        callback(new Error('Only JPG, JPEG and PNG images are allowed!'));
    }
};

const upload = multer({
    storage,
    fileFilter: filefilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

module.exports = upload;