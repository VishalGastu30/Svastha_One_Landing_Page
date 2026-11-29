import { z } from 'zod';
import { LIMITS } from './pricing.config';

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const cartSchema = z
  .object({
    branches: z
      .array(z.enum(['core', 'retain']))
      .min(1, 'At least 1 branch is required.')
      .max(LIMITS.maxBranches, `Maximum ${LIMITS.maxBranches} branches supported in cart.`),
    cycle: z.enum(['monthly', 'yearly']),
    founding: z.boolean(),
    discoverCount: z.number().int().min(0),
    studioInterest: z.boolean(),
    extras: z.object({
      doctors: z.number().int().min(0).max(LIMITS.maxExtras),
      staff: z.number().int().min(0).max(LIMITS.maxExtras),
      storagePacks: z.number().int().min(0).max(LIMITS.maxExtras),
    }),
  })
  .refine((data) => data.discoverCount <= data.branches.length, {
    message: 'Discover websites cannot exceed number of branches.',
    path: ['discoverCount'],
  });

export const checkoutContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  clinic: z
    .string()
    .trim()
    .min(2, 'Please enter your clinic name (at least 2 characters).')
    .max(120, 'Clinic name must be 120 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .refine((v) => indianPhoneRegex.test(v), {
      message: 'Please enter a valid 10-digit Indian mobile number.',
    }),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter your city.')
    .max(80, 'City must be 80 characters or fewer.'),
  notes: z
    .string()
    .trim()
    .max(500, 'Notes must be 500 characters or fewer.')
    .optional()
    .default(''),
});

export const checkoutPayloadSchema = z.object({
  cart: cartSchema,
  contact: checkoutContactSchema,
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Please agree so we can contact you about this request.',
    }),
  }),
  hp: z.string().max(0).optional().default(''),
  startedAt: z.number().finite(),
});

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80),
  clinic: z
    .string()
    .trim()
    .min(2, 'Please enter your clinic name.')
    .max(120),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .refine((v) => indianPhoneRegex.test(v), {
      message: 'Please enter a valid 10-digit Indian mobile number.',
    }),
  email: z.string().trim().email('Please enter a valid email address.'),
  city: z.string().trim().min(2, 'Please enter your city.').max(80),
  branches: z.string().trim().max(20).optional().default(''),
  message: z
    .string()
    .trim()
    .min(5, 'Please tell us briefly how we can help.')
    .max(1000, 'Message must be 1000 characters or fewer.'),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Please agree so we can reply to your message.',
    }),
  }),
  hp: z.string().max(0).optional().default(''),
  startedAt: z.number().finite(),
});

export type CheckoutContactInput = z.infer<typeof checkoutContactSchema>;
export type ContactPayloadInput = z.infer<typeof contactPayloadSchema>;
