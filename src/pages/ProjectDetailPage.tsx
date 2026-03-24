import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { getProject } from '../api/projects';
import Loading from '../components/ui/Loading';
import Alert from '../components/ui/Alert';
import Card from '../components/ui/card';
import Badge from '../components/ui/badge';
import type { Project } from '../types';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      try {
        const data = await getProject(Number(id));
        setProject(data);
      } catch {
        setError('Failed to load project details.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <Loading />;
  if (error)
    return (
      <Alert variant="error" className="mx-auto max-w-2xl">
        {error}
      </Alert>
    );
  if (!project) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      >
        ← Back to Projects
      </Link>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {project.title}
          </h1>
          <Badge
            variant={
              project.status === 'open'
                ? 'success'
                : project.status === 'in_progress'
                  ? 'info'
                  : 'default'
            }
          >
            {project.status}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Budget:
            </span>{' '}
            $
            {project.min_budget} – ${project.max_budget}
          </div>
          <div>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              Duration:
            </span>{' '}
            {project.duration} days
          </div>
          {project.category && (
            <div>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                Category:
              </span>{' '}
              {project.category.name}
            </div>
          )}
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
            Description
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-gray-600 dark:text-gray-300">
            {project.description}
          </p>
        </div>

        {project.skills.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Required Skills
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <Badge key={skill.id} variant="info">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Contact info */}
        {(project.contact_email ||
          project.contact_phone ||
          project.contact_note) && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Contact Information
            </h2>
            <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {project.contact_email && (
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${project.contact_email}`}
                    className="text-indigo-600 dark:text-indigo-400"
                  >
                    {project.contact_email}
                  </a>
                </p>
              )}
              {project.contact_phone && <p>Phone: {project.contact_phone}</p>}
              {project.contact_note && <p>Note: {project.contact_note}</p>}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          <span>
            Posted by{' '}
            {project.client?.profile?.display_name || project.client?.name}
          </span>
          <span>·</span>
          <span>{new Date(project.created_at).toLocaleDateString()}</span>
        </div>
      </Card>
    </div>
  );
}
