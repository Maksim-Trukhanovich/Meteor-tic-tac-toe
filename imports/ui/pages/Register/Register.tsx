import React, { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Accounts } from 'meteor/accounts-base';
import { ROUTES } from '/imports/constants/routes.constants';
import type { RegisterFormData } from './types';
import { FormInput } from '../../shared/FormInput/FormInput';
import { SubmitButton } from '../../shared/SubmitButton/SubmitButton';
import { MIN_PASSWORD_LENGTH } from './constants';

export const Register = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
      return;
    }

    setLoading(true);

    Accounts.createUser(
      {
        email: formData.email,
        password: formData.password,
      },
      (err) => {
        setLoading(false);
        if (err) {
          setError(err.message || 'Registration failed');
        } else {
          navigate(ROUTES.HOME);
        }
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
      <div className="bg-white rounded-lg p-8 shadow-2xl w-full max-w-md">
        <h1 className="text-3xl mb-6 text-center text-gray-800">Register</h1>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FormInput
            id="email"
            name="email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <FormInput
            id="password"
            name="password"
            type="password"
            label="Password"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading}
            minLength={MIN_PASSWORD_LENGTH}
          />
          <FormInput
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            disabled={loading}
            minLength={MIN_PASSWORD_LENGTH}
          />
          <SubmitButton loading={loading} loadingText="Registering...">
            Register
          </SubmitButton>
        </form>
        <p className="text-center mt-6 text-gray-600 text-sm">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="text-indigo-500 no-underline font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
