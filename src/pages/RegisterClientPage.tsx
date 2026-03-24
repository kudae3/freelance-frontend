import { Navigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import ClientRegisterForm from '../components/auth/ClientRegisterForm';
import Card from '../components/ui/card';

export default function RegisterClientPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Register as Client
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Create your account and start hiring freelancers
          </p>
        </div>
        <Card>
          <ClientRegisterForm />
        </Card>
      </div>
    </div>
  );
}
