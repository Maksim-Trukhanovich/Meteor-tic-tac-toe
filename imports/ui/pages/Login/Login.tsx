import React, { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Meteor } from 'meteor/meteor';
import { ROUTES } from '/imports/constants/routes.constants';
import type { LoginFormData } from './types';
import { FormInput } from '../../shared/FormInput/FormInput';
import { SubmitButton } from '../../shared/SubmitButton/SubmitButton';

export const Login = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    Meteor.loginWithPassword(
      formData.email,
      formData.password,
      (err) => {
        setLoading(false);
        if (err) {
          setError(err.message || 'Login failed');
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
        <h1 className="text-3xl mb-6 text-center text-gray-800">Login</h1>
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
          />
          <SubmitButton loading={loading} loadingText="Logging in...">
            Login
          </SubmitButton>
        </form>
        <p className="text-center mt-6 text-gray-600 text-sm">
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} className="text-indigo-500 no-underline font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
