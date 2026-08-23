import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { FormField } from '@/components/shared/FormField';
import { PasswordInput } from '@/components/shared/PasswordInput';
import { Button } from '@/components/ui/button';
import { useChangePassword } from '@/queries/useAuthQueries';
import { changePasswordSchema, type ChangePasswordFormValues } from '@/validators/authSchemas';

/** useChangePassword clears the session server-side on success (see useAuthQueries.ts) — the toast tells the vendor to expect the redirect to login rather than it appearing to hang. */
export function ChangePasswordForm() {
  const changePassword = useChangePassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema) });

  function onSubmit(values: ChangePasswordFormValues) {
    changePassword.mutate(
      { oldPassword: values.oldPassword, newPassword: values.newPassword },
      { onSuccess: () => toast('Password changed. Please log in again.') },
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <FormField label="Current password" htmlFor="cp-old" error={errors.oldPassword?.message}>
        <PasswordInput id="cp-old" autoComplete="current-password" {...register('oldPassword')} />
      </FormField>
      <FormField label="New password" htmlFor="cp-new" error={errors.newPassword?.message}>
        <PasswordInput id="cp-new" autoComplete="new-password" {...register('newPassword')} />
      </FormField>
      <FormField label="Confirm new password" htmlFor="cp-confirm" error={errors.confirmPassword?.message}>
        <PasswordInput id="cp-confirm" autoComplete="new-password" {...register('confirmPassword')} />
      </FormField>
      {changePassword.isError && <p className="text-sm text-danger">{changePassword.error.message}</p>}
      <Button type="submit" disabled={changePassword.isPending} className="self-start">
        {changePassword.isPending ? 'Updating…' : 'Change Password'}
      </Button>
    </form>
  );
}
