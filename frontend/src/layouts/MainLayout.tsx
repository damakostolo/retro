import { Outlet } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import layoutStyles from '../styles/layout.module.css';

export const MainLayout = () => (
  <div className={layoutStyles.appShell}>
    <Header />
    <main className={layoutStyles.mainContent}>
      <Outlet />
    </main>
    <Footer />
  </div>
);
