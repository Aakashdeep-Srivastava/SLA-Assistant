import Joi from 'joi';

export const habitSchema = {
  create: Joi.object({
    title: Joi.string().required().min(3).max(100),
    category: Joi.string().required(),
    frequency: Joi.string().valid('daily', 'weekly', 'monthly').required(),
    target: Joi.number().integer().min(1).optional(),
    color: Joi.string().optional()
  }),

  update: Joi.object({
    title: Joi.string().min(3).max(100).optional(),
    category: Joi.string().optional(),
    frequency: Joi.string().valid('daily', 'weekly', 'monthly').optional(),
    target: Joi.number().integer().min(1).optional(),
    color: Joi.string().optional(),
    completed: Joi.number().integer().min(0).optional(),
    streak: Joi.number().integer().min(0).optional()
  })
};