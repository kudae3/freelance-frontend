import { useState, useEffect, type FormEvent } from 'react';
import { getCategories, getSkills } from '../../api/lookups';
import { createProject } from '../../api/projects';
import Input from '../ui/input';
import Select from '../ui/select';
import Button from '../ui/button';
import Alert from '../ui/Alert';
import type { Category, Skill, ApiValidationError } from '../../types';
import axios from 'axios';

interface CreateProjectFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CreateProjectForm({
  onSuccess,
  onCancel,
}: CreateProjectFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [duration, setDuration] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<number[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cats, sk] = await Promise.all([getCategories(), getSkills()]);
        setCategories(cats);
        setSkills(sk);
      } catch {
        setError('Failed to load form data.');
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);

    try {
      await createProject({
        title,
        description,
        category_id: Number(categoryId),
        min_budget: Number(minBudget),
        max_budget: Number(maxBudget),
        duration: Number(duration),
        contact_email: contactEmail || undefined,
        contact_phone: contactPhone || undefined,
        contact_note: contactNote || undefined,
        skill_ids: selectedSkills.length > 0 ? selectedSkills : undefined,
      });
      onSuccess();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data) {
        const data = err.response.data as ApiValidationError;
        setError(data.message || 'Failed to create project.');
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

      <Input
        label="Project Title"
        placeholder="e.g. Build a portfolio website"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={getFieldError('title')}
        required
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description
        </label>
        <textarea
          className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm shadow-sm
            transition placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
          rows={4}
          placeholder="Describe the project requirements in detail..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        {getFieldError('description') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('description')}
          </p>
        )}
      </div>

      <Select
        label="Category"
        placeholder="Select category"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        error={getFieldError('category_id')}
        options={categories.map((c) => ({ value: c.id, label: c.name }))}
        required
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Min Budget ($)"
          type="number"
          placeholder="500"
          value={minBudget}
          onChange={(e) => setMinBudget(e.target.value)}
          error={getFieldError('min_budget')}
          required
          min="0"
        />
        <Input
          label="Max Budget ($)"
          type="number"
          placeholder="2000"
          value={maxBudget}
          onChange={(e) => setMaxBudget(e.target.value)}
          error={getFieldError('max_budget')}
          required
          min="0"
        />
        <Input
          label="Duration (days)"
          type="number"
          placeholder="30"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          error={getFieldError('duration')}
          required
          min="1"
        />
      </div>

      {/* Skills */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Required Skills (optional)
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Contact Email (optional)"
          type="email"
          placeholder="contact@company.com"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          error={getFieldError('contact_email')}
        />
        <Input
          label="Contact Phone (optional)"
          type="tel"
          placeholder="+1 234 567 890"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          error={getFieldError('contact_phone')}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Contact Note (optional)
        </label>
        <textarea
          className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm shadow-sm
            transition placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none
            focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
          rows={2}
          placeholder="Any additional notes for freelancers..."
          value={contactNote}
          onChange={(e) => setContactNote(e.target.value)}
        />
      </div>

      <div className="flex gap-3">
        <Button type="submit" loading={loading} className="flex-1">
          Create Project
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
