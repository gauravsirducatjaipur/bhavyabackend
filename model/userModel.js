const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // Personal Information
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  dob: {
    type: Date
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"]
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 10,
    maxlength: 10
  },
  // Login Credentials
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    select: false,
    trim: true
  },
  // Address Information
  addressLine1: {
    type: String,
    required: true,
    trim: true
  },
  addressLine2: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  locality: {
    type: String,
    trim: true
  },
  pinCode: {
    type: String,
    required: true,
    trim: true
  },
  // Profile Information
  profileImage: {
    type: String,
    default: "https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG.png",
    trim: true
  },
  alternateMobile: {
    type: String,
    trim: true
  },
  // Security Information
  securityQuestion: {
    type: String,
    trim: true
  },

  securityAnswer: {
    type: String,
    trim: true
  },
  // Account Preferences
  preferredLanguage: {
    type: String,
    default: "English",
    trim: true
  },
  isTermsAccepted: {
    type: Boolean,
    required: true,
    message: "Terms and conditions must be accepted"
  },
  // Account Management
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  isVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;
