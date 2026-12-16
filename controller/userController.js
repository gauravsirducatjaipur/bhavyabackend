const User = require('../model/userModel');
const cloudinary = require('../config/cloudinary');
const bcrypt = require('bcryptjs');
const fs = require('fs');

const registerController = async (req, res) => {
    let cloudinaryUpload = null;
    try {
        console.log("Register API hit");

        // 1. Get all form fields
        const { fullName, dob, gender, email, mobile} = req.body;
        const { username, password, confirmPassword, addressLine1, addressLine2, country, state, city} = req.body;
        const { locality, pinCode, alternateMobile} = req.body;
        const { securityQuestion, securityAnswer, preferredLanguage, isTermsAccepted} = req.body;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^[0-9]{10}$/
        const gendersList = ["Male", "Female", "Other"];
        
        
        if (!emailRegex.test(email)) 
            return res.status(400).json({ success: false, message: "Invalid email address"});
      
        if (!mobileRegex.test(mobile)) 
            return res.status(400).json({success: false,message: "Mobile number must contain exactly 10 digits"});
      
        if (alternateMobile && !mobileRegex.test(alternateMobile)) 
            return res.status(400).json({ success: false, message: "Invalid alternate mobile number"});
        
        if (gender && !gendersList.includes(gender)) 
            return res.status(400).json({ success: false, message: "Invalid gender"});
        
        if (dob && isNaN(Date.parse(dob))) 
            return res.status(400).json({ success: false, message: "Invalid date of birth" });

        if (password.length < 8) 
            return res.status(400).json({ success: false, message: "Password must contain at least 8 characters"});

        if (confirmPassword !== undefined && password !== confirmPassword)
            return res.status(400).json({ success: false, message: "Password and confirm password do not match"});
        
        const termsAccepted = isTermsAccepted === true || isTermsAccepted === "true";

        if (!termsAccepted)
            return res.status(400).json({ success: false, message: "Please accept terms and conditions"});

        if (!req.file)
            return res.status(400).json({ success: false, message: "Profile image is required"});

        const existingUser = await User.findOne({email: email.trim().toLowerCase()});

        if (existingUser) 
            return res.status(409).json({ success: false, message: `${email} already exists`});
        
        cloudinaryUpload = await cloudinary.uploader.upload(req.file.path);

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = new User({
            fullName,
            dob: dob || undefined,
            gender,
            email,
            mobile,
            username,
            password: hashedPassword,
            addressLine1,
            addressLine2,
            country,
            state,
            city,
            locality,
            pinCode,
            profileImage: cloudinaryUpload.secure_url,
            alternateMobile,
            securityQuestion,
            securityAnswer,
            preferredLanguage,
            isTermsAccepted: termsAccepted
        });

    // console.log("user information is ready to store/save in mongodb is", user)

        await user.save();

        // Remove sensitive information from response
        const userResponse = user.toObject();

        delete userResponse.password;
        delete userResponse.securityAnswer;

        return res.status(201).json({ success: true, message: "User registered successfully", user: userResponse});

    } catch (error) {
        console.error("Registration Error:", error);
        return res.status(500).json({ success: false, message: "Registration failed", error: error.message});
    }
};


const loginController = async (req, res) => {
    try {
        const { username, password } = req.body;

        // 1. Validate fields
        if (!username || !password) {
            return res.status(400).json({ success: false, message: "Username and password are required"});
        }

        // 2. Find user in MongoDB
        const user = await User.findOne({ username: username.trim()}).select("+password");

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid username or password"});
        }

        // 3. Compare password
        const isMatch = await bcrypt.compare( password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid username or password"});
        }

        // 4. Remove password from response
        const userData = user.toObject();
        delete userData.password;

        return res.status(200).json({ success: true, message: "Login successful", user: userData});
    }
    catch (error) {
        console.log("Login Error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error"});
    }
};


module.exports = { registerController, loginController };











  


// // Configuration
// cloudinary.config({ 
//     cloud_name: 'lzjremcw', 
//     api_key: '313996295185343', 
//     api_secret: '<your_api_secret>' // Click 'View API Keys' above to copy your API secret
// });
























// lzjremcw
// 313996295185343
// _JPY9YDhOFFl3JP1FvmIgC4WFMo

// CLOUDINARY_URL=cloudinary://313996295185343:_JPY9YDhOFFl3JP1FvmIgC4WFMo@lzjremcw

// import { v2 as cloudinary } from 'cloudinary';

// (async function() {

//     // Configuration
//     cloudinary.config({ 
//         cloud_name: 'lzjremcw', 
//         api_key: '313996295185343', 
//         api_secret: '_JPY9YDhOFFl3JP1FvmIgC4WFMo' // Click 'View API Keys' above to copy your API secret
//     });
    
//     // Upload an image
//      const uploadResult = await cloudinary.uploader
//        .upload(
//            'https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg', {
//                public_id: 'shoes',
//            }
//        )
//        .catch((error) => {
//            console.log(error);
//        });
    
//     console.log(uploadResult);
    
//     // Optimize delivery by resizing and applying auto-format and auto-quality
//     const optimizeUrl = cloudinary.url('shoes', {
//         fetch_format: 'auto',
//         quality: 'auto'
//     });
    
//     console.log(optimizeUrl);
    
//     // Transform the image: auto-crop to square aspect_ratio
//     const autoCropUrl = cloudinary.url('shoes', {
//         crop: 'auto',
//         gravity: 'auto',
//         width: 500,
//         height: 500,
//     });
    
//     console.log(autoCropUrl);    
// })();