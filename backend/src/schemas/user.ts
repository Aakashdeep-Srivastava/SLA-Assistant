import Joi from 'joi';

export const userSchema = {
  updateProfile: Joi.object({
    name: Joi.string().min(2).max(50).optional(),
    location: Joi.string().allow('').optional(),
    cultural_preferences: Joi.array().items(Joi.string()).optional(),
    sustainability_level: Joi.number().integer().min(1).max(5).optional(),
    avatar_url: Joi.string().uri().allow('').optional()
  })
};