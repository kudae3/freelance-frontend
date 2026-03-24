import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import Input from '../ui/input';
import Button from '../ui/button';
import Alert from '../ui/Alert';
import type { ApiValidationError } from '../../types';
import axios from 'axios';

export default function ClientRegisterForm() {
  const { registerClient } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [phone, setPhone] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      await registerClient({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        phone: phone || undefined,
        display_name: displayName,
        description: description || undefined,
        website: website || undefined,
        address: address || undefined,
      });
      navigate('/');
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data) {
        const data = err.response.data as ApiValidationError;
        setError(data.message || 'Registration failed.');
        if (data.errors) setFieldErrors(data.errors);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getFieldError = (field: string) => fieldErrors[field]?.[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <Alert variant="error">{error}</Alert>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          placeholder="Jane Smith"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={getFieldError('name')}
          required
        />
        <Input
          label="Display Name"
          placeholder="janesmith"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          error={getFieldError('display_name')}
          required
        />
      </div>

      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={getFieldError('email')}
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={getFieldError('password')}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
      </div>

      <Input
        label="Phone (optional)"
        type="tel"
        placeholder="+1 234 567 890"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={getFieldError('phone')}
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Company / Business Description (optional)
        </label>
        <textarea
          className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm shadow-sm
            transition placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
          rows={3}
          placeholder="Tell us about your company or what kind of projects you're looking to hire for..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {getFieldError('description') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('description')}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Website (optional)"
          placeholder="https://yourcompany.com"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          error={getFieldError('website')}
        />
        <Input
          label="Address (optional)"
          placeholder="123 Main St, City"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          error={getFieldError('address')}
        />
      </div>

      <Button type="submit" loading={loading} className="w-full">
        Register as Client
      </Button>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
