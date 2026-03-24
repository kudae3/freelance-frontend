import { Navigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import RoleSelector from '../components/auth/RoleSelector';

export default function RegisterPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Create an account
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Choose your role to get started
          </p>
        </div>
        <RoleSelector />
      </div>
    </div>
  );
}
