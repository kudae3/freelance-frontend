import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { getCategories, getSkills } from '../../api/lookups';
import Input from '../ui/input';
import Select from '../ui/select';
import Button from '../ui/button';
import Alert from '../ui/Alert';
import type { Category, Skill, ApiValidationError } from '../../types';
import axios from 'axios';

export default function FreelancerRegisterForm() {
  const { registerFreelancer } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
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
  const [bio, setBio] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<number[]>([]);
  const [urls, setUrls] = useState<string[]>(['']);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cats, sk] = await Promise.all([getCategories(), getSkills()]);
        setCategories(cats);
        setSkills(sk);
      } catch {
        setError('Failed to load form data. Please refresh.');
      }
    };
    fetchData();
  }, []);

  const handleSkillToggle = (skillId: number) => {
    setSelectedSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId],
    );
  };

  const addUrlField = () => setUrls((prev) => [...prev, '']);
  const removeUrlField = (index: number) =>
    setUrls((prev) => prev.filter((_, i) => i !== index));
  const updateUrl = (index: number, value: string) =>
    setUrls((prev) => prev.map((u, i) => (i === index ? value : u)));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      await registerFreelancer({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        phone: phone || undefined,
        display_name: displayName,
        bio: bio || undefined,
        experience_level: experienceLevel as 'junior' | 'mid' | 'senior',
        category_id: Number(categoryId),
        skill_ids: selectedSkills.length > 0 ? selectedSkills : undefined,
        urls: urls.filter((u) => u.trim()) || undefined,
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
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={getFieldError('name')}
          required
        />
        <Input
          label="Display Name"
          placeholder="johndoe"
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Experience Level"
          placeholder="Select level"
          value={experienceLevel}
          onChange={(e) => setExperienceLevel(e.target.value)}
          error={getFieldError('experience_level')}
          options={[
            { value: 'junior', label: 'Junior' },
            { value: 'mid', label: 'Mid-Level' },
            { value: 'senior', label: 'Senior' },
          ]}
          required
        />
        <Select
          label="Category"
          placeholder="Select category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          error={getFieldError('category_id')}
          options={categories.map((c) => ({
            value: c.id,
            label: c.name,
          }))}
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Bio (optional)
        </label>
        <textarea
          className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm shadow-sm
            transition placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
          rows={3}
          placeholder="Tell us about yourself..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        {getFieldError('bio') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('bio')}
          </p>
        )}
      </div>

      {/* Skills */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Skills (optional)
        </label>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => handleSkillToggle(skill.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition
                ${
                  selectedSkills.includes(skill.id)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700'
                }`}
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      {/* URLs */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Portfolio URLs (optional)
        </label>
        {urls.map((url, index) => (
          <div key={index} className="mb-2 flex gap-2">
            <Input
              placeholder="https://your-portfolio.com"
              value={url}
              onChange={(e) => updateUrl(index, e.target.value)}
              className="flex-1"
            />
            {urls.length > 1 && (
              <button
                type="button"
                onClick={() => removeUrlField(index)}
                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addUrlField}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          + Add another URL
        </button>
      </div>

      <Button type="submit" loading={loading} className="w-full">
        Register as Freelancer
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
