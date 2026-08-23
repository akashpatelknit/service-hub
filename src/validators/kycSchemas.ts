import { z } from 'zod';

/** Mirrors service-hub-backend/src/features/auth/validators/kyc.validation.js exactly (confirmed against the working Expo app's PersonalInfoStep/BankDetailsStep). */

export const kycInfoSchema = z.object({
  firstName: z.string().trim().min(2, 'At least 2 characters').max(50),
  lastName: z.string().trim().min(2, 'At least 2 characters').max(50),
  middleName: z.union([z.string().trim().max(50), z.literal('')]).optional(),
  dob: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter your date of birth'),
  email: z.string().trim().toLowerCase().email('Invalid email format'),
  phoneNumber: z.string().trim().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format'),
  occupation: z.union([z.string().trim().max(100), z.literal('')]).optional(),
});

export type KycInfoFormValues = z.infer<typeof kycInfoSchema>;

export const kycDocumentNumberSchema = z.string().trim().min(5, 'Document number must be at least 5 characters');

export const kycBankDetailsSchema = z.object({
  accountHolderName: z.string().trim().min(1, 'Required').max(100),
  accountNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{9,18}$/, 'Must be 9-18 digits'),
  ifscCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code'),
  bankName: z.union([z.string().trim().max(100), z.literal('')]).optional(),
  branchName: z.union([z.string().trim().max(100), z.literal('')]).optional(),
});

export type KycBankDetailsFormValues = z.infer<typeof kycBankDetailsSchema>;
