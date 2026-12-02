import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { FormField } from '@/components/shared/FormField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUpdateProfile } from '@/queries/useAuthQueries';
import { updateProfileSchema, type UpdateProfileFormValues } from '@/validators/authSchemas';
import type { VendorProfile } from '@/api/types';

const lockedFieldClass = 'disabled:cursor-not-allowed disabled:opacity-100 disabled:bg-muted disabled:text-ink-primary';

interface VendorProfileFormProps {
  vendor: VendorProfile;
}

/**
 * Edits exactly the fields that exist on the real Vendor model
 * (CoreAccessor.updateVendorCoreFields's allowlist) via PATCH /auth/vendor/me.
 * Business-profile fields with no backing (description, category, website, address,
 * bank details) were deliberately dropped from this screen rather than kept as a
 * fake save.
 */
export function VendorProfileForm({ vendor }: VendorProfileFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const updateProfile = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: vendor.firstName ?? '',
      lastName: vendor.lastName ?? '',
      middleName: vendor.middleName ?? '',
      phoneNumber: vendor.phoneNumber,
      email: vendor.email ?? '',
      dob: vendor.dob ? vendor.dob.slice(0, 10) : '',
      purpose: vendor.purpose ?? '',
      serviceRadius: String(vendor.serviceRadius),
    },
  });

  function onSubmit(values: UpdateProfileFormValues) {
    updateProfile.mutate(
      {
        firstName: values.firstName || undefined,
        lastName: values.lastName || undefined,
        middleName: values.middleName || undefined,
        phoneNumber: values.phoneNumber,
        email: values.email || undefined,
        dob: values.dob || undefined,
        purpose: values.purpose || undefined,
        serviceRadius: Number(values.serviceRadius),
      },
      {
        onSuccess: () => {
          toast.success('Profile updated');
          setIsEditing(false);
        },
        onError: (error) => toast.error(error.message || 'Could not update profile'),
      },
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Profile</CardTitle>
          {!isEditing && (
            <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FormField label="First name" htmlFor="p-firstName" error={errors.firstName?.message}>
              <Input id="p-firstName" disabled={!isEditing} className={lockedFieldClass} {...register('firstName')} />
            </FormField>
            <FormField label="Middle name" htmlFor="p-middleName" error={errors.middleName?.message}>
              <Input id="p-middleName" disabled={!isEditing} className={lockedFieldClass} {...register('middleName')} />
            </FormField>
            <FormField label="Last name" htmlFor="p-lastName" error={errors.lastName?.message}>
              <Input id="p-lastName" disabled={!isEditing} className={lockedFieldClass} {...register('lastName')} />
            </FormField>
          </div>
          <FormField label="Phone" htmlFor="p-phone" error={errors.phoneNumber?.message}>
            <Input id="p-phone" disabled={!isEditing} className={lockedFieldClass} {...register('phoneNumber')} />
          </FormField>
          <FormField label="Email" htmlFor="p-email" error={errors.email?.message}>
            <Input id="p-email" type="email" disabled={!isEditing} className={lockedFieldClass} {...register('email')} />
          </FormField>
          <FormField label="Date of birth" htmlFor="p-dob" error={errors.dob?.message}>
            <Input id="p-dob" type="date" disabled={!isEditing} className={lockedFieldClass} {...register('dob')} />
          </FormField>
          <FormField label="Purpose" htmlFor="p-purpose" error={errors.purpose?.message}>
            <textarea
              id="p-purpose"
              rows={3}
              disabled={!isEditing}
              className={`flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ${lockedFieldClass}`}
              {...register('purpose')}
            />
          </FormField>
          <FormField label="Service radius (km)" htmlFor="p-serviceRadius" error={errors.serviceRadius?.message}>
            <Input id="p-serviceRadius" type="number" min={1} max={100} disabled={!isEditing} className={lockedFieldClass} {...register('serviceRadius')} />
          </FormField>
        </CardContent>
      </Card>

      {isEditing && (
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              reset();
              setIsEditing(false);
            }}
            disabled={updateProfile.isPending}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={updateProfile.isPending}>
            {updateProfile.isPending ? 'Saving…' : 'Save Changes'}
          </Button>
        </div>
      )}
    </form>
  );
}
