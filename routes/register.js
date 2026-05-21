const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/userschema');




router.get('/', function(req, res, next) {
  
  res.render('register'); 
});


router.post('/', async function(req, res, next) {
  try {
    const { email, password } = req.body;


    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password.' });
    }


    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }


    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

  
    const newUser = new User({ 
      email, 
      password: hashedPassword 
    });
    await newUser.save();
   res.redirect('/blog');


  } catch (error) {
    console.error('Sign-up error:', error);
  
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;