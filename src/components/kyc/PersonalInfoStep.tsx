import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { KycInfo } from '@/api/types';
import { FormField } from '@/components/shared/FormField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSubmitKycInfo } from '@/queries/useKycQueries';
import { kycInfoSchema, type KycInfoFormValues } from '@/validators/kycSchemas';

export function PersonalInfoStep({ defaultValues }: { defaultValues?: Partial<KycInfo> }) {
  const submitInfo = useSubmitKycInfo();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<KycInfoFormValues>({
    resolver: zodResolver(kycInfoSchema),
    defaultValues: {
      firstName: defaultValues?.firstName ?? '',
      lastName: defaultValues?.lastName ?? '',
      middleName: defaultValues?.middleName ?? '',
      dob: defaultValues?.dob?.slice(0, 10) ?? '',
      email: defaultValues?.email ?? '',
      phoneNumber: defaultValues?.phoneNumber ?? '',
      occupation: defaultValues?.occupation ?? '',
    },
  });

  const onSubmit = (values: KycInfoFormValues) =>
    submitInfo.mutate({
      ...values,
      middleName: values.middleName || undefined,
      occupation: values.occupation || undefined,
    });

  return (
    <div>
      <h2 className="text-xl font-semibold text-ink-primary">Personal details</h2>
      <p className="mb-6 mt-1 text-sm text-ink-secondary">Step 1 of 4</p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="First name" htmlFor="kyc-firstName" error={errors.firstName?.message}>
            <Input id="kyc-firstName" autoComplete="given-name" {...register('firstName')} />
          </FormField>
          <FormField label="Last name" htmlFor="kyc-lastName" error={errors.lastName?.message}>
            <Input id="kyc-lastName" autoComplete="family-name" {...register('lastName')} />
          </FormField>
        </div>

        <FormField label="Middle name (optional)" htmlFor="kyc-middleName" error={errors.middleName?.message}>
          <Input id="kyc-middleName" {...register('middleName')} />
        </FormField>

        <FormField label="Date of birth" htmlFor="kyc-dob" error={errors.dob?.message}>
          <Input id="kyc-dob" type="date" autoComplete="bday" {...register('dob')} />
        </FormField>

        <FormField label="Email" htmlFor="kyc-email" error={errors.email?.message}>
          <Input id="kyc-email" type="email" autoComplete="email" {...register('email')} />
        </FormField>

        <FormField label="Phone number" htmlFor="kyc-phoneNumber" error={errors.phoneNumber?.message}>
          <Input id="kyc-phoneNumber" type="tel" autoComplete="tel" {...register('phoneNumber')} />
        </FormField>

        <FormField label="Occupation (optional)" htmlFor="kyc-occupation" error={errors.occupation?.message}>
          <Input id="kyc-occupation" placeholder="Electrician" {...register('occupation')} />
        </FormField>

        {submitInfo.isError && (
          <p className="rounded-md bg-danger-subtle px-3 py-2 text-sm text-danger-subtle-text">{submitInfo.error.message}</p>
        )}

        <Button type="submit" size="lg" disabled={submitInfo.isPending}>
          {submitInfo.isPending ? 'Saving…' : 'Continue'}
        </Button>
      </form>
    </div>
  );
}
