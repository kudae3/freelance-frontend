import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/card';
import Badge from '../components/ui/badge';

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  const fl = user.freelancer;
  const cl = user.client;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">
        My Profile
      </h1>

      <Card>
        <div className="flex items-start gap-4">
          {user.profile?.avatar ? (
            <img
              src={user.profile.avatar}
              alt={user.profile?.display_name || user.name}
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {user.profile?.display_name || user.name}
              </h2>
              <Badge variant={user.is_verified ? 'success' : 'warning'}>
                {user.role}
                {!user.is_verified && ' · pending'}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
            {user.phone && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.phone}
              </p>
            )}
          </div>
        </div>

        {/* Freelancer-specific info */}
        {fl && (
          <div className="mt-6 space-y-4 border-t border-gray-100 pt-6 dark:border-gray-800">
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              Freelancer Profile
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Experience Level
                </span>
                <p className="font-medium capitalize text-gray-900 dark:text-gray-100">
                  {fl.experience_level}
                </p>
              </div>
              {fl.category && (
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Category
                  </span>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {fl.category.name}
                  </p>
                </div>
              )}
            </div>
            {fl.bio && (
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Bio
                </span>
                <p className="mt-1 text-gray-700 dark:text-gray-300">
                  {fl.bio}
                </p>
              </div>
            )}
            {fl.urls && fl.urls.length > 0 && (
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Portfolio Links
                </span>
                <ul className="mt-1 space-y-1">
                  {fl.urls.map((url, i) => (
                    <li key={i}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        {url}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Client-specific info */}
        {cl && (
          <div className="mt-6 space-y-4 border-t border-gray-100 pt-6 dark:border-gray-800">
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              Client Profile
            </h3>
            {cl.description && (
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Description
                </span>
                <p className="mt-1 text-gray-700 dark:text-gray-300">
                  {cl.description}
                </p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {cl.website && (
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Website
                  </span>
                  <p>
                    <a
                      href={cl.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      {cl.website}
                    </a>
                  </p>
                </div>
              )}
              {cl.address && (
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Address
                  </span>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {cl.address}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Skills */}
        {user.skills.length > 0 && (
          <div className="mt-6 border-t border-gray-100 pt-6 dark:border-gray-800">
            <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <Badge key={skill.id} variant="info">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          Member since {new Date(user.created_at).toLocaleDateString()}
        </div>
      </Card>
    </div>
  );
}
