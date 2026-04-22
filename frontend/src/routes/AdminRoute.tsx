import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoadingState } from '../components/common/LoadingState';

export const AdminRoute = () => {
  const { initialized, isAuthenticated, isAdmin } = useAuth();

  if (!initialized) {
    return <LoadingState message="Перевіряємо доступ..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/not-authorized" replace />;
  }

  return <Outlet />;
};
