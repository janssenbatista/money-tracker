import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export function PrivateRoute() {
  const { session, loading } = useAuth();

  if (loading) return null;

  return session ? <Outlet /> : <Navigate to="/login" replace />;
}
