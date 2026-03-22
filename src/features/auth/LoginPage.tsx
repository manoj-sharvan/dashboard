import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Briefcase, Lock, Mail } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { login } from './slices/authSlice';
import { LoginCredentials } from '../../shared/types';
import { Button } from '../../shared/components/ui/Button';
import { Input } from '../../shared/components/ui/Input';
import { Card, CardContent } from '../../shared/components/ui/Card';

export const LoginPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginCredentials>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading } = useAppSelector((state) => state.auth);

  const onSubmit = async (data: LoginCredentials) => {
    try {
      await dispatch(login(data)).unwrap();
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center flex-col items-center">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-surface-200 flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-brand-600" />
          </div>
          <h2 className="text-center text-3xl font-extrabold text-surface-900">
            Sign in to your account
          </h2>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardContent className="pt-6">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Email address"
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                error={errors.email?.message}
                icon={<Mail className="w-4 h-4" />}
                placeholder="admin@example.com"
              />

              <Input
                label="Password"
                type="password"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters'
                  }
                })}
                error={errors.password?.message}
                icon={<Lock className="w-4 h-4" />}
                placeholder="••••••"
              />

              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={isLoading}
              >
                Sign in
              </Button>
            </form>
            
            <div className="mt-6 text-center text-sm text-surface-500 bg-surface-50 p-4 rounded-lg border border-surface-100">
              <p className="font-semibold text-surface-700 mb-1">Demo Credentials:</p>
              <p>Admin: <code className="text-brand-600">admin@example.com</code></p>
              <p>User: <code className="text-brand-600">user@example.com</code></p>
              <p>Password: <code className="text-brand-600">password123</code></p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
