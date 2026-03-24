import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import Alert from '../ui/Alert';

export default function VerifiedClientRoute() {
  const { user, isClient, isVerifiedClient } = useAuth();

  if (!isClient) {
    return <Navigate to="/" replace />;
  }

  if (!isVerifiedClient) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <Alert variant="warning">
          <p className="font-medium">Account Pending Verification</p>
          <p className="mt-1">
            Hi {user?.profile?.display_name || user?.name}, your account is
            currently being reviewed by our admin team. You'll be able to access
            your dashboard and create projects once your account is verified.
          </p>
        </Alert>
      </div>
    );
  }

  return <Outlet />;
}
