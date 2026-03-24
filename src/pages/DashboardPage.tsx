import { useState, useEffect, useCallback } from 'react';
import { getDashboard } from '../api/dashboard';
import Card from '../components/ui/card';
import Loading from '../components/ui/Loading';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/button';
import ProjectList from '../components/projects/ProjectList';
import CreateProjectForm from '../components/projects/CreateProjectForm';
import type { DashboardStats, Project } from '../types';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboard();
      setStats(data.stats);
      setProjects(data.projects.data);
    } catch {
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleProjectCreated = () => {
    setShowCreateForm(false);
    fetchDashboard();
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Manage your projects
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          {showCreateForm ? 'Cancel' : '+ New Project'}
        </Button>
      </div>

      {error && (
        <Alert variant="error" className="mb-6">
          {error}
        </Alert>
      )}

      {/* Stats */}
      {stats && (
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <Card>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Total Projects
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-gray-100">
              {stats.total_projects}
            </p>
          </Card>
          <Card>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              In Progress
            </p>
            <p className="mt-1 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
              {stats.in_progress}
            </p>
          </Card>
          <Card>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Completed
            </p>
            <p className="mt-1 text-3xl font-bold text-green-600 dark:text-green-400">
              {stats.completed}
            </p>
          </Card>
          <Card>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Closed
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-400 dark:text-gray-500">
              {stats.closed}
            </p>
          </Card>
        </div>
      )}

      {/* Create Project Form */}
      {showCreateForm && (
        <Card className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
            Create New Project
          </h2>
          <CreateProjectForm
            onSuccess={handleProjectCreated}
            onCancel={() => setShowCreateForm(false)}
          />
        </Card>
      )}

      {/* Project List */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Your Projects
        </h2>
        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
