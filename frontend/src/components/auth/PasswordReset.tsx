import React from 'react';
import { useForm } from '../../hooks/useForm';
import { authService } from '../../services/auth';
import { passwordResetRequestSchema, passwordResetSchema } from '../../validation/auth';

interface RequestResetFormData {
  email: string;
}

interface ResetPasswordFormData {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export const RequestPasswordReset: React.FC = () => {
  const {
    values,
    errors,
    loading,
    handleChange,
    handleSubmit,
  } = useForm<RequestResetFormData>({
    initialValues: { email: '' },
    schema: passwordResetRequestSchema,
    onSubmit: async (values) => {
      await authService.requestPasswordReset(values.email);
      alert('If an account exists with this email, you will receive reset instructions.');
    },
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={values.email}
          onChange={handleChange('email')}
          className={`mt-1 block w-full rounded-md ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Reset Password'}
      </button>
    </form>
  );
};

export const ResetPassword: React.FC = () => {
  const {
    values,
    errors,
    loading,
    handleChange,
    handleSubmit,
  } = useForm<ResetPasswordFormData>({
    initialValues: {
      token: '',
      newPassword: '',
      confirmPassword: '',
    },
    schema: passwordResetSchema,
    onSubmit: async (values) => {
      await authService.resetPassword(values.token, values.newPassword);
      alert('Password successfully reset. You can now log in with your new password.');
      window.location.href = '/login';
    },
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="token" className="block text-sm font-medium">
          Reset Token
        </label>
        <input
          type="text"
          id="token"
          value={values.token}
          onChange={handleChange('token')}
          className={`mt-1 block w-full rounded-md ${
            errors.token ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.token && (
          <p className="mt-1 text-sm text-red-500">{errors.token}</p>
        )}
      </div>
      <div>
        <label htmlFor="newPassword" className="block text-sm font-medium">
          New Password
        </label>
        <input
          type="password"
          id="newPassword"
          value={values.newPassword}
          onChange={handleChange('newPassword')}
          className={`mt-1 block w-full rounded-md ${
            errors.newPassword ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.newPassword && (
          <p className="mt-1 text-sm text-red-500">{errors.newPassword}</p>
        )}
      </div>
      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium">
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange('confirmPassword')}
          className={`mt-1 block w-full rounded-md ${
            errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Resetting...' : 'Set New Password'}
      </button>
    </form>
  );
};
