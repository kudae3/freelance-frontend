import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { getFreelancer } from '../api/freelancers';
import Loading from '../components/ui/Loading';
import Alert from '../components/ui/Alert';
import Card from '../components/ui/card';
import Badge from '../components/ui/badge';
import type { User } from '../types';
import { MdVerified } from "react-icons/md";

const levelVariant: Record<string, 'default' | 'success' | 'warning' | 'info'> = {
  junior: 'default',
  mid: 'info',
  senior: 'success',
};

export default function FreelancerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [freelancer, setFreelancer] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      try {
        const data = await getFreelancer(Number(id));
        setFreelancer(data);
      } catch {
        setError('Failed to load freelancer profile.');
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
  if (!freelancer) return null;

  const fl = freelancer.freelancer;

  // Normalize urls - API might return JSON string or array
  const urls: string[] = Array.isArray(fl?.urls)
    ? fl.urls
    : typeof fl?.urls === 'string'
      ? JSON.parse(fl.urls)
      : [];

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/freelancers"
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      >
        ← Back to Freelancers
      </Link>

      <Card>
        <div className="flex items-start gap-4">
          {freelancer.profile?.avatar ? (
            <img
              src={freelancer.profile.avatar}
              alt={freelancer.profile?.display_name || freelancer.name}
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
              {freelancer.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {freelancer.profile?.display_name || freelancer.name}
              </h1>
              {fl?.experience_level && (
                <Badge variant={levelVariant[fl.experience_level] || 'default'}>
                  {fl.experience_level}
                </Badge>
              )}
              {freelancer.is_verified && (
                <Badge variant="success" className='flex flex-row gap-1'>Verified <MdVerified /></Badge>
              )}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {freelancer.name}
            </p>
            {fl?.category && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {fl.category.name}
              </p>
            )}
          </div>
        </div>

        {fl?.bio && (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              About
            </h2>
            <p className="mt-2 whitespace-pre-wrap text-gray-600 dark:text-gray-300">
              {fl.bio}
            </p>
          </div>
        )}

        {freelancer.skills.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Skills
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {freelancer.skills.map((skill) => (
                <Badge key={skill.id} variant="info">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {urls.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Portfolio Links
            </h2>
            <div className="mt-3 space-y-3">
              {urls.map((url, index) => {
                // Check if URL is an image (Appwrite storage or common extensions)
                const isImage =
                  url.includes('/storage/buckets/') && url.includes('/view') ||
                  /\.(jpg|jpeg|png|gif|webp|svg|bmp)(\?|$)/i.test(url);

                return isImage ? (
                  <div
                    key={index}
                    className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800"
                  >
                    <img
                      src={url}
                      alt={`Portfolio item ${index + 1}`}
                      className="h-auto max-h-64 w-full object-cover"
                    />
                  </div>
                ) : (
                  <div key={index}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      {url}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          Member since {new Date(freelancer.created_at).toLocaleDateString()}
        </div>
      </Card>
    </div>
  );
}
