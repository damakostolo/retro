import { NavLink, Outlet } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import layoutStyles from '../styles/layout.module.css';

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/games', label: 'Ігри' },
  { to: '/admin/genres', label: 'Жанри' },
  { to: '/admin/platforms', label: 'Платформи' },
  { to: '/admin/comments', label: 'Коментарі' },
  { to: '/admin/users', label: 'Користувачі' },
];

export const AdminLayout = () => (
  <div className={layoutStyles.appShell}>
    <Header />
    <main className={layoutStyles.mainContent}>
      <section className={layoutStyles.adminShell}>
        <aside className={layoutStyles.adminSidebar}>
          <p className={layoutStyles.sidebarEyebrow}>ADMIN PANEL</p>
          <h2 className={layoutStyles.sidebarTitle}>Керування порталом</h2>
          <nav className={layoutStyles.sidebarNav}>
            {adminLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `${layoutStyles.sidebarLink} ${isActive ? layoutStyles.sidebarLinkActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className={layoutStyles.adminContent}>
          <Outlet />
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
