import { useEffect, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { User } from '../types/models';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/errors';
import { formatDate } from '../utils/format';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import adminStyles from '../styles/admin.module.css';

export const AdminUsersPage = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await retroApi.getUsers();
      setUsers(data);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
  }, []);

  const handleDelete = async (entry: User) => {
    if (!window.confirm(`Видалити користувача "${entry.username}"?`)) {
      return;
    }

    try {
      await retroApi.deleteUser(entry.id);
      setFeedback('Користувача видалено.');
      await loadUsers();
    } catch (deleteError) {
      setFeedback(getErrorMessage(deleteError));
    }
  };

  if (loading) {
    return <LoadingState message="Завантажуємо користувачів..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void loadUsers()} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>USER MANAGEMENT</p>
        <h1>Користувачі системи</h1>
      </div>
      {feedback && <p className={adminStyles.feedback}>{feedback}</p>}
      <section className={adminStyles.panel}>
        <div className={adminStyles.tableWrap}>
          <table className={adminStyles.table}>
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Роль</th>
                <th>Створено</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {users.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.username}</td>
                  <td>{entry.email}</td>
                  <td>{entry.role}</td>
                  <td>{formatDate(entry.createdAt)}</td>
                  <td className={adminStyles.actionsCell}>
                    <button
                      type="button"
                      className={adminStyles.dangerButton}
                      onClick={() => void handleDelete(entry)}
                      disabled={entry.id === user?.id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
