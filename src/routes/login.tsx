import { createRoute, Link, useNavigate } from '@tanstack/react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { FormField } from '@/components/shared/FormField';
import { PasswordInput } from '@/components/shared/PasswordInput';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { useLogin } from '@/queries/useAuthQueries';
import { loginSchema, type LoginFormValues } from '@/validators/authSchemas';
import { Route as RootRoute } from './__root';

const loginSearchSchema = z.object({
  returnTo: z.string().optional(),
});

function LoginPage() {
  const { returnTo } = Route.useSearch();
  const navigate = useNavigate();
  const login = useLogin();
  const { canInstall } = useInstallPrompt();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (values: LoginFormValues) => {
    login.mutate(values, {
      onSuccess: () => {
        // Most vendors won't think to check the browser menu for "Add to Home
        // Screen" themselves — nudge them right after their first successful
        // action in this browser, when the install banner (see __root.tsx) is
        // already visible above.
        if (canInstall) {
          toast('You can install ServiceHub Vendor as an app from the banner above for quicker access.');
        }
        void navigate({ to: returnTo ?? '/' });
      },
    });
  };

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-12">
      <h1 className="text-2xl font-semibold text-ink-primary">Log in</h1>
      <p className="mt-1 text-sm text-ink-secondary">Welcome back to ServiceHub Vendor.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
        <FormField label="Email or phone number" htmlFor="identifier" error={errors.identifier?.message}>
          <Input id="identifier" autoComplete="username" {...register('identifier')} />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput id="password" autoComplete="current-password" {...register('password')} />
        </FormField>

        {login.isError && (
          <p className="rounded-md bg-danger-subtle px-3 py-2 text-sm text-danger-subtle-text">
            {(login.error as { message?: string })?.message ?? 'Could not log in. Please try again.'}
          </p>
        )}

        <Button type="submit" size="lg" disabled={login.isPending}>
          {login.isPending ? 'Logging in…' : 'Log in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-secondary">
        New to ServiceHub?{' '}
        <Link to="/register" search={{ returnTo }} className="font-medium text-ink-link hover:underline">
          Create a vendor account
        </Link>
      </p>
    </div>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/login',
  validateSearch: loginSearchSchema,
  component: LoginPage,
});
