const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt'); 
const User = require('../models/userschema'); 

 router.get('/', function(req, res, next) {
  res.render('login'); 
});

router.post('/', async function(req, res, next) {
   
    try {
    const { email, password } = req.body;

  
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    
   
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

  
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }


    res.redirect('/blog');

  } catch (error) {
    console.error('Sign-in error:', error);
    return res.status(500).json({ 
      message: 'Internal server error.',
      error: error.message 
    });
  }
});

module.exports = router;