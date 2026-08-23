import { z } from 'zod';

/** Mirrors service-hub-backend's auth validators + Vendor model constraints exactly. */

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be at most 128 characters')
  .regex(/^(?=.*[A-Za-z])(?=.*\d).+$/, 'Password must contain at least one letter and one number');

const nameSchema = z.string().trim().min(1).max(50);

/** Vendor.phoneNumber (src/core/models/vendor.model.js). */
const phoneSchema = z.string().trim().regex(/^\+?[1-9]\d{1,14}$/, 'Enter a valid phone number');

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Email or phone number is required'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: nameSchema,
    lastName: nameSchema,
    // Vendor.phoneNumber is required at the model layer; email is optional there.
    phoneNumber: phoneSchema,
    email: z.union([z.string().trim().toLowerCase().email('Invalid email format'), z.literal('')]).optional(),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
