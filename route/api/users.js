const mongoose = require('mongoose');
const express = require('express');
const Joi = require('joi');
const { User, validateUser } = require('../models/users');
const asyncMiddleware = require('../../middleware/async');

const router = express.Router();
const selectQuery = 'firstName lastName email';

router.get('/', asyncMiddleware(async (req, res) => {
    const users = await User.find().select(selectQuery);
    res.send(users);
}));

router.post('/', asyncMiddleware(async (req, res) => {
    const { error } = validateUser(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    user = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email
    });

    user = await user.save();
    const { ...createdUser } = user._doc;
    res.send(createdUser);
}));

module.exports = router;


