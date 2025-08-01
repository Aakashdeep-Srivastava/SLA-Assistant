import Joi from 'joi';

export const authSchema = {
  register: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    name: Joi.string().required().min(2).max(50),
    location: Joi.string().optional().allow(''),
    cultural_preferences: Joi.array().items(Joi.string()).optional(),
    sustainability_level: Joi.number().integer().min(1).max(5).optional()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  })
};