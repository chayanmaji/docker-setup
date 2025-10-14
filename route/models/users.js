const mongoose = require('mongoose');
const Joi = require('joi');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 255
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 255
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        minlength: 5,
        maxlength: 255,
        unique: true
    }
});


const User = new mongoose.model('User', userSchema);

const validateUser = (user) => {
    const schema = Joi.object({
        firstName: Joi.string()
                    .max(255)
                    .required(),
        lastName: Joi.string()
                    .max(255)
                    .required(),
        email: Joi.string()
                .email({ tlds: { allow: false } })    
                .required()
    });

    return schema.validate(user);
}

module.exports.User = User;
module.exports.validateUser = validateUser;
module.exports.userSchema = userSchema;