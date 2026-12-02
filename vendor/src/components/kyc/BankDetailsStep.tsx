import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { KycBankDetails } from '@/api/types';
import { FormField } from '@/components/shared/FormField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSubmitKycBankDetails } from '@/queries/useKycQueries';
import { kycBankDetailsSchema, type KycBankDetailsFormValues } from '@/validators/kycSchemas';

export function BankDetailsStep({ defaultValues }: { defaultValues?: Partial<KycBankDetails> }) {
  const submitBankDetails = useSubmitKycBankDetails();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<KycBankDetailsFormValues>({
    resolver: zodResolver(kycBankDetailsSchema),
    defaultValues: {
      accountHolderName: defaultValues?.accountHolderName ?? '',
      accountNumber: defaultValues?.accountNumber ?? '',
      ifscCode: defaultValues?.ifscCode ?? '',
      bankName: defaultValues?.bankName ?? '',
      branchName: defaultValues?.branchName ?? '',
    },
  });

  const onSubmit = (values: KycBankDetailsFormValues) =>
    submitBankDetails.mutate({
      ...values,
      bankName: values.bankName || undefined,
      branchName: values.branchName || undefined,
    });

  return (
    <div>
      <h2 className="text-xl font-semibold text-ink-primary">Bank details</h2>
      <p className="mb-6 mt-1 text-sm text-ink-secondary">Step 3 of 4</p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField label="Account holder name" htmlFor="kyc-accountHolderName" error={errors.accountHolderName?.message}>
          <Input id="kyc-accountHolderName" placeholder="As per bank records" {...register('accountHolderName')} />
        </FormField>

        <FormField label="Account number" htmlFor="kyc-accountNumber" error={errors.accountNumber?.message}>
          <Input id="kyc-accountNumber" inputMode="numeric" placeholder="123456789012" {...register('accountNumber')} />
        </FormField>

        <FormField label="IFSC code" htmlFor="kyc-ifscCode" error={errors.ifscCode?.message}>
          <Input id="kyc-ifscCode" placeholder="HDFC0001234" className="uppercase" {...register('ifscCode')} />
        </FormField>

        <FormField label="Bank name (optional)" htmlFor="kyc-bankName" error={errors.bankName?.message}>
          <Input id="kyc-bankName" placeholder="HDFC Bank" {...register('bankName')} />
        </FormField>

        <FormField label="Branch name (optional)" htmlFor="kyc-branchName" error={errors.branchName?.message}>
          <Input id="kyc-branchName" placeholder="MG Road" {...register('branchName')} />
        </FormField>

        {submitBankDetails.isError && (
          <p className="rounded-md bg-danger-subtle px-3 py-2 text-sm text-danger-subtle-text">{submitBankDetails.error.message}</p>
        )}

        <Button type="submit" size="lg" disabled={submitBankDetails.isPending}>
          {submitBankDetails.isPending ? 'Saving…' : 'Continue'}
        </Button>
      </form>
    </div>
  );
}
