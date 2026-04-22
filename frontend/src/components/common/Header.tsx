import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import layoutStyles from '../../styles/layout.module.css';

export const Header = () => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  return (
    <header className={layoutStyles.header}>
      <div className={layoutStyles.headerInner}>
        <NavLink to="/" className={layoutStyles.brand}>
          <span className={layoutStyles.brandBadge}>RV</span>
          <div>
            <span className={layoutStyles.brandTitle}>Retro Vault</span>
            <span className={layoutStyles.brandSubtitle}>Portal</span>
          </div>
        </NavLink>

        <nav className={layoutStyles.nav}>
          <NavLink to="/" className={layoutStyles.navLink}>
            Головна
          </NavLink>
          <NavLink to="/catalog" className={layoutStyles.navLink}>
            Каталог
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/profile" className={layoutStyles.navLink}>
              Профіль
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin/dashboard" className={layoutStyles.navLink}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className={layoutStyles.headerActions}>
          {isAuthenticated ? (
            <>
              <span className={layoutStyles.userChip}>{user?.username}</span>
              <button type="button" className={layoutStyles.ghostButton} onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={layoutStyles.ghostButton}>
                Login
              </NavLink>
              <NavLink to="/register" className={layoutStyles.primaryButton}>
                Sign Up
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
