import Joi from 'joi';

export const recommendationSchema = {
  create: Joi.object({
    category: Joi.string().required(),
    location: Joi.object({
      lat: Joi.number().optional(),
      lng: Joi.number().optional(),
      city: Joi.string().optional()
    }).optional(),
    preferences: Joi.array().items(Joi.string()).optional()
  })
};