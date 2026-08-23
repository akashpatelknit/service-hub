import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { Plus, Trash2 } from 'lucide-react';
import { FormField } from '@/components/shared/FormField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ServiceImagePicker } from './ServiceImagePicker';
import { SERVICE_CATEGORIES, serviceFormSchema, type ServiceFormInput, type ServiceFormValues } from '@/validators/serviceSchemas';
import type { VendorService } from '@/api/types';

const PRICING_TYPE_LABEL: Record<ServiceFormValues['pricingType'], string> = {
  fixed: 'Fixed price',
  hourly: 'Per hour',
  'per-guest': 'Per guest',
  'per-unit': 'Per unit',
};

interface VendorServiceFormProps {
  defaultValues?: Partial<VendorService>;
  onSubmit: (values: ServiceFormValues) => void;
  isPending: boolean;
  submitLabel: string;
  errorMessage?: string;
}

export function VendorServiceForm({ defaultValues, onSubmit, isPending, submitLabel, errorMessage }: VendorServiceFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ServiceFormInput, unknown, ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      name: defaultValues?.name ?? '',
      category: defaultValues?.category ?? '',
      description: defaultValues?.description ?? '',
      image: defaultValues?.image ?? '',
      startingPrice: defaultValues?.startingPrice ?? undefined,
      pricingType: defaultValues?.pricingType ?? 'fixed',
      availability: defaultValues?.availability ?? '',
      addons: defaultValues?.addons ?? [],
      terms: defaultValues?.terms ?? '',
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'addons' });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Controller
        control={control}
        name="image"
        render={({ field }) => <ServiceImagePicker value={field.value} onChange={field.onChange} error={errors.image?.message} />}
      />

      <FormField label="Service name" htmlFor="svc-name" error={errors.name?.message}>
        <Input id="svc-name" placeholder="Wedding Catering Package" {...register('name')} />
      </FormField>

      <FormField label="Category" htmlFor="svc-category" error={errors.category?.message}>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="svc-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField label="Description" htmlFor="svc-description" error={errors.description?.message}>
        <textarea
          id="svc-description"
          rows={3}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          placeholder="Describe what's included in this service…"
          {...register('description')}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Starting price (₹)" htmlFor="svc-price" error={errors.startingPrice?.message}>
          <Input id="svc-price" type="number" min={0} {...register('startingPrice')} />
        </FormField>
        <FormField label="Pricing type" htmlFor="svc-pricingType" error={errors.pricingType?.message}>
          <Controller
            control={control}
            name="pricingType"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="svc-pricingType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PRICING_TYPE_LABEL).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
      </div>

      <FormField label="Availability" htmlFor="svc-availability" error={errors.availability?.message}>
        <Input id="svc-availability" placeholder="Weekends & weekdays, 15 days advance booking" {...register('availability')} />
      </FormField>

      <div>
        <Label>Add-ons</Label>
        <div className="mt-1.5 space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-2">
              <Input placeholder="Add-on name" {...register(`addons.${index}.name`)} />
              <Input type="number" min={0} placeholder="Price" className="w-28" {...register(`addons.${index}.price`)} />
              <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} aria-label="Remove add-on">
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => append({ name: '', price: 0 })}>
            <Plus className="size-3.5" />
            Add add-on
          </Button>
        </div>
      </div>

      <FormField label="Terms & conditions" htmlFor="svc-terms" error={errors.terms?.message}>
        <textarea
          id="svc-terms"
          rows={2}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          placeholder="50% advance to confirm booking…"
          {...register('terms')}
        />
      </FormField>

      {errorMessage && <p className="rounded-md bg-danger-subtle px-3 py-2 text-sm text-danger-subtle-text">{errorMessage}</p>}

      <Button type="submit" size="lg" disabled={isPending}>
        {isPending ? 'Saving…' : submitLabel}
      </Button>
    </form>
  );
}
