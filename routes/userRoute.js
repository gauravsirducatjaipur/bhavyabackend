const express = require('express');
const path = require('path');
const multer = require('multer');
const { registerController } = require('../controller/userController');
const profileUpload = require('../middleware/profileImage');

const router = express.Router();

router.post('/register', profileUpload.single('profileImage'), registerController);

module.exports = router;