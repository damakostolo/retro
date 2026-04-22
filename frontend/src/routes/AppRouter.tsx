import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { GameDetailsPage } from '../pages/GameDetailsPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ProfilePage } from '../pages/ProfilePage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { AdminGamesPage } from '../pages/AdminGamesPage';
import { AdminGenresPage } from '../pages/AdminGenresPage';
import { AdminPlatformsPage } from '../pages/AdminPlatformsPage';
import { AdminCommentsPage } from '../pages/AdminCommentsPage';
import { AdminUsersPage } from '../pages/AdminUsersPage';
import { NotAuthorizedPage } from '../pages/NotAuthorizedPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const AppRouter = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/games/:slug" element={<GameDetailsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/not-authorized" element={<NotAuthorizedPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Route>

    <Route element={<AdminRoute />}>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="games" element={<AdminGamesPage />} />
        <Route path="genres" element={<AdminGenresPage />} />
        <Route path="platforms" element={<AdminPlatformsPage />} />
        <Route path="comments" element={<AdminCommentsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
      </Route>
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
