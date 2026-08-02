import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export function PublicRoute() {
  const { session, loading } = useAuth();

  if (loading) return null;

  return session ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
