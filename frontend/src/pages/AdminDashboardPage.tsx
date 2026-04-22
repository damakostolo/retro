import { useEffect, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { DashboardStats } from '../types/models';
import { getErrorMessage } from '../utils/errors';
import { formatDate } from '../utils/format';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import adminStyles from '../styles/admin.module.css';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      try {
        const data = await retroApi.getStats();
        setStats(data);
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    };

    void loadStats();
  }, []);

  if (loading) {
    return <LoadingState message="Завантажуємо статистику..." />;
  }

  if (error || !stats) {
    return <ErrorState message={error || 'Не вдалося завантажити статистику.'} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>ADMIN DASHBOARD</p>
        <h1>Операційна панель порталу</h1>
      </div>

      <div className={adminStyles.metricsGrid}>
        <article className={adminStyles.metricCard}>
          <span>{stats.counts.games}</span>
          <p>Ігор у каталозі</p>
        </article>
        <article className={adminStyles.metricCard}>
          <span>{stats.counts.users}</span>
          <p>Користувачів</p>
        </article>
        <article className={adminStyles.metricCard}>
          <span>{stats.counts.comments}</span>
          <p>Коментарів</p>
        </article>
        <article className={adminStyles.metricCard}>
          <span>{stats.counts.wishlistEntries}</span>
          <p>Wishlist entries</p>
        </article>
      </div>

      <div className={adminStyles.columns}>
        <section className={adminStyles.panel}>
          <h2>Останні користувачі</h2>
          <div className={adminStyles.activityList}>
            {stats.latestUsers.map((entry) => (
              <article key={entry.id} className={adminStyles.activityCard}>
                <strong>{entry.username}</strong>
                <span>{entry.email}</span>
                <small>{formatDate(entry.createdAt)}</small>
              </article>
            ))}
          </div>
        </section>

        <section className={adminStyles.panel}>
          <h2>Останні коментарі</h2>
          <div className={adminStyles.activityList}>
            {stats.latestComments.map((entry) => (
              <article key={entry.id} className={adminStyles.activityCard}>
                <strong>{entry.user?.username}</strong>
                <span>{entry.game?.title}</span>
                <p>{entry.content}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
