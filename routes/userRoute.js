const express = require('express');
const path = require('path');
const multer = require('multer');
const { registerController, loginController } = require('../controller/userController');
const profileUpload = require('../middleware/profileImage');

const router = express.Router();

router.post('/register', profileUpload.single('profileImage'), registerController);
router.post('/login', loginController);

module.exports = router;