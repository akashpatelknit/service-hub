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

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

/** Mirrors updateProfileSchema (service-hub-backend/src/features/auth/validators/auth.validation.js) — only the fields CoreAccessor.updateVendorCoreFields actually persists. */
export const updateProfileSchema = z.object({
  firstName: nameSchema.optional().or(z.literal('')),
  lastName: nameSchema.optional().or(z.literal('')),
  middleName: nameSchema.optional().or(z.literal('')),
  phoneNumber: phoneSchema,
  email: z.union([z.string().trim().toLowerCase().email('Invalid email format'), z.literal('')]).optional(),
  dob: z.string().optional().or(z.literal('')),
  purpose: z.string().trim().max(500, 'Must be at most 500 characters').optional().or(z.literal('')),
  // Kept as a string (not z.coerce.number()) so the form's input type matches its
  // output type — zodResolver otherwise infers a `number` field from an `unknown`
  // input, which useForm's generic can't reconcile. Converted to a number just
  // before the PATCH call in VendorProfileForm.
  serviceRadius: z
    .string()
    .refine((v) => v.trim() !== '' && !Number.isNaN(Number(v)), 'Must be a number')
    .refine((v) => Number(v) >= 1 && Number(v) <= 100, 'Must be between 1 and 100km'),
});

export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>;
