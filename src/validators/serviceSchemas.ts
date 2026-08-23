import { z } from 'zod';

export const serviceAddonSchema = z.object({
  name: z.string().min(1, 'Add-on name is required'),
  price: z.coerce.number().min(0, 'Price must be 0 or more'),
});

export const serviceFormSchema = z.object({
  name: z.string().min(3, 'Service name must be at least 3 characters'),
  category: z.string().min(1, 'Select a category'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  image: z.string().min(1, 'Add a service image'),
  startingPrice: z.coerce.number().positive('Price must be greater than 0'),
  pricingType: z.enum(['fixed', 'hourly', 'per-guest', 'per-unit']),
  availability: z.string().min(1, 'Describe your availability'),
  addons: z.array(serviceAddonSchema),
  terms: z.string().min(1, 'Add your terms & conditions'),
});

// z.coerce.number() makes the schema's input type (raw string from an <input>) differ
// from its output type (number) — useForm needs the input shape for defaultValues/
// register, while onSubmit receives the coerced output shape. See VendorServiceForm's
// three-generic useForm<Input, any, Output> for how these two are wired together.
export type ServiceFormInput = z.input<typeof serviceFormSchema>;
export type ServiceFormValues = z.output<typeof serviceFormSchema>;

export const SERVICE_CATEGORIES = ['Catering', 'Events', 'Photography', 'Decor', 'Entertainment'] as const;
