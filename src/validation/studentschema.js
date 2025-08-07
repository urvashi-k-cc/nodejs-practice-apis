import Joi from 'joi';

export const studentSchema = Joi.object({
  studentname: Joi.string().required(),
  studentemail: Joi.string().email().required(),
  course: Joi.string().required(),
  phone: Joi.string().required(),
  address: Joi.string().required(),
});
