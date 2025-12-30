const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User.js');

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch=await bcrypt.compare(password,user.password)
    if( !isMatch) return res.status(401).json({error:'Invalid credentials'})
    const payload={
      userId:user._id
    }
    const token= jwt.sign(payload,process.env.JWT_SECRET,{
      expiresIn:'1h'
    })

    // Store token in cookie
    res.cookie("token", token, {
      httpOnly: true,     // JS cannot access
      // secure: false,      // true in production (HTTPS)
      sameSite: "none",    // protects CSRF
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    
    res.json({
      token,
      user_id: user._id,
      username: user.username,
      liked: user.likedSongs,
      active: true
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Register
// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();

    const payload = {
      userId: user._id
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '1h'
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    res.status(201).json({
      token,
      user_id: user._id,
      username: user.username,
      liked: [],
      active: true
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;