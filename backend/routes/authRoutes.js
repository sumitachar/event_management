const express = require('express');
const router = express.Router();
const { User, Contact } = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const upload = require('../middleware/upload'); // Import upload middleware
require('dotenv').config();





// Configure Nodemailer
const transporter = nodemailer.createTransport({
  secure:true,
  service: 'gmail',
  port:465,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});
// const transporter = nodemailer.createTransport({
//   host: 'smtp.ethereal.email',
//   port: 587,
//   auth: {
//       user: 'robbie.hand@ethereal.email',
//       pass: '***'
//   }
// });

// Middleware to authenticate token
const authenticateToken = (req, res, next) => {
  const token = req.header('Authorization').replace('Bearer ', '');
  if (!token) return res.status(401).send({ message: 'Access Denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).send({ message: 'Invalid Token' });
  }
};

// Signup route
// router.post('/signup', upload.single('image'), async (req, res) => {
//   const { signUpDetails } = req.body;
//   const imagePath = req.file ? req.file.path : null;

//   try {
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(password, saltRounds);
//     const otp = Math.floor(100000 + Math.random() * 900000).toString();
//     // console.log(imagePath, username, password, email, otp, process.env.EMAIL, process.env.PASSWORD);

//     const newUser = new User({ username, password: hashedPassword, email, otp, image: imagePath });
//     await newUser.save();

//     // Send OTP Email
//     let info = await transporter.sendMail({
//       from: process.env.EMAIL,
//       to: email,
//       subject: 'OTP Verification',
//       text: `Your OTP is: ${otp}`,
//     });

//     // console.log('Email sent:', info.messageId); // Corrected log message
//     res.status(201).send({ message: 'Successfully submitted', emailInfo: info.messageId });
//   } catch (error) {
//     console.error('Error during signup:', error);
//     res.status(500).send({ message: 'Failed to submit', error });
//   }
// });
router.post('/signup', async (req, res) => {
  try {
    const { email, password, correctOtp } = req.body;
    // console.log("######",email, password, correctOtp)

    // Check if all fields are provided
    if (!email || !password || !correctOtp) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Hash Password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create User
    const newUser = new User({
      email,
      password: hashedPassword,
      otp: correctOtp, // Store OTP for verification
    });

    await newUser.save();

    // Send OTP Email
    let info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: 'OTP Verification',
      text: `Your OTP is: ${correctOtp}`,
    });

    return res.status(201).json({
      message: 'User registered successfully. OTP sent to email.',
      emailInfo: info.messageId,
      user: { email },
    });

  } catch (error) {
    console.error('Signup Error:', error);
    return res.status(500).json({ message: 'Signup failed', error: error.message });
  }
});

// Verify OTP API
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });

    user.isVerified = true;
    user.otp = null; // Clear OTP after verification
    await user.save();

    res.status(200).json({ message: 'OTP verified. You can now log in.' });
  } catch (err) {
    res.status(500).json({ message: 'Error in verifying OTP', error: err.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email' });
    }

    console.log('Stored Password:', user.password);
    console.log('Entered Password:', password);

    if (!password || !user.password) {
      return res.status(400).json({ message: 'Password is required or incorrect' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password Match:', isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({
      message: 'Login successful',
      token,
      user: { username: user.username, email: user.email, image: user.image },
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
});



// Fetch current user's data
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password'); // Exclude password
    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    res.send(user);
  } catch (error) {
    res.status(500).send({ message: 'Failed to fetch user data', error });
  }
});


router.post('/contact', async (req, res) => {
  // console.log("########",req.body)
  const { name, email, subject, describe, userEmail } = req.body;
  try {
    // Save to database
    const newContact = new Contact({ name, email, subject, describe, userEmail });
    console.log(newContact, req.body)
    await newContact.save();
    res.status(201).send({ message: 'Successfully submitted' },);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to send email' })
  }


});



module.exports = router;
