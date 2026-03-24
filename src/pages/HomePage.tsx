import { useState, useEffect } from 'react';
import { getProjects } from '../api/projects';
import { getCategories } from '../api/lookups';
import ProjectList from '../components/projects/ProjectList';
import Loading from '../components/ui/Loading';
import Alert from '../components/ui/Alert';
import Input from '../components/ui/input';
import Select from '../components/ui/select';
import type { Project, Category } from '../types';

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const filters: Record<string, string | number> = {};
      if (search) filters.search = search;
      if (categoryId) filters.category_id = Number(categoryId);

      const response = await getProjects(filters);
      setProjects(response.data);
    } catch {
      setError('Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProjects();
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Browse Projects
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Find projects that match your skills
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white
              hover:bg-indigo-700 transition dark:hover:bg-indigo-500"
          >
            Search
          </button>
        </form>
        <div className="w-full sm:w-48">
          <Select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            placeholder="All Categories"
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
          />
        </div>
      </div>

      {error && (
        <Alert variant="error" className="mb-4">
          {error}
        </Alert>
      )}

      {loading ? <Loading /> : <ProjectList projects={projects} />}
    </div>
  );
}
