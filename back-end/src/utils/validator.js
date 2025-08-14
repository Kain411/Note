const joi = require('joi');

const validator = (schema) => (payload) => 
    schema.validate(payload, { abortEarly: false });

const loginSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().min(6).max(10).required()
})

const signupSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().min(6).max(10).required(),
    confirmPassword: joi.ref('password')
})

exports.validateLogin = validator(loginSchema);

exports.validateSignup = validator(signupSchema);