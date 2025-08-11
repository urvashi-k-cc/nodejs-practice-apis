import Joi from 'joi';

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(255).required().messages({
    'string.min': 'Name must be at least 3 characters long',
    'string.max': 'Name cannot exceed 255 characters',
    'any.required': 'Name is required',
  }),
  email: Joi.string().email().max(150).required().messages({
    'string.email': 'Email must be a valid email address',
    'string.max': 'Email cannot exceed 150 characters',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).max(255).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'string.max': 'Password cannot exceed 255 characters',
    'any.required': 'Password is required',
  }),
  role: Joi.string().valid('student', 'faculty', 'admin').optional().messages({
    'any.only': 'Role must be one of student, faculty, or admin',
  }),
  adminPassword:Joi.string().min(6).max(255).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'string.max': 'Password cannot exceed 255 characters',
    // 'any.required': 'Password is required',
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().max(150).required().messages({
    'string.email': 'Email must be a valid email address',
    'string.max': 'Email cannot exceed 150 characters',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).max(255).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'string.max': 'Password cannot exceed 255 characters',
    'any.required': 'Password is required',
  }),
});