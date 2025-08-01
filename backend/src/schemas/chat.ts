import Joi from 'joi';

export const chatMessageSchema = Joi.object({
  message: Joi.string().required().min(1).max(1000),
  context: Joi.object({
    location: Joi.string().optional(),
    previousTopics: Joi.array().items(Joi.string()).optional(),
    userPreferences: Joi.array().items(Joi.string()).optional()
  }).optional()
});