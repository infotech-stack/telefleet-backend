const Joi = require('joi');

const relaxedPasswordRegex = /^[A-Za-z0-9!@#$%^&*]{4,30}$/;

const loginSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(relaxedPasswordRegex).required()
});

const userCreateSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().pattern(relaxedPasswordRegex).required(),
  role: Joi.string().valid('admin', 'supervisor', 'telecaller').required()
});

const userUpdateSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30),
  email: Joi.string().email(),
  password: Joi.string().pattern(relaxedPasswordRegex),
  role: Joi.string().valid('admin', 'supervisor', 'telecaller'),
  is_active: Joi.boolean()
}).min(1);

module.exports = { loginSchema, userCreateSchema, userUpdateSchema };
