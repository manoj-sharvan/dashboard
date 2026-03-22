import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Save } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/components/ui/Card';
import { Input } from '../../shared/components/ui/Input';
import { Button } from '../../shared/components/ui/Button';
import { withAuth } from '../../shared/hocs/withAuth';

type SettingsFormInputs = {
  name: string;
  email: string;
  company: string;
  emailUpdates: boolean;
  securityAlerts: boolean;
};

const SettingsPage: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SettingsFormInputs>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      company: 'Acme Corp',
      emailUpdates: true,
      securityAlerts: true,
    }
  });

  const onSubmit = async (_data: SettingsFormInputs) => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSaving(false);
    toast.success('Settings updated successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-surface-900">Settings</h1>
        <p className="text-surface-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                {...register('name', { required: 'Name is required' })}
                error={errors.name?.message}
              />
              <Input
                label="Email Address"
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                error={errors.email?.message}
              />
              <Input
                label="Company"
                {...register('company')}
              />
              <div className="flex flex-col justify-end">
                <Input
                  label="Role"
                  value={user?.role || 'User'}
                  disabled
                  className="bg-surface-50 text-surface-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-surface-200">
              <h4 className="text-sm font-medium text-surface-900 mb-4">Email Notifications</h4>
              <div className="space-y-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-brand-600 border-surface-300 rounded focus:ring-brand-500 cursor-pointer"
                    {...register('emailUpdates')}
                  />
                  <span className="ml-3 text-sm text-surface-700">Receive product updates and news</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-brand-600 border-surface-300 rounded focus:ring-brand-500 cursor-pointer"
                    {...register('securityAlerts')}
                  />
                  <span className="ml-3 text-sm text-surface-700">Receive security alerts (recommended)</span>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-surface-200 flex items-center justify-end gap-4">
              <Button type="submit" isLoading={isSaving}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

// Protect this route, and only allow Admins
export default withAuth(SettingsPage, { requiredRole: 'Admin' });
