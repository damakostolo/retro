import { useEffect, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { Platform } from '../types/models';
import { getErrorMessage } from '../utils/errors';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import formStyles from '../styles/forms.module.css';
import adminStyles from '../styles/admin.module.css';

export const AdminPlatformsPage = () => {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [formState, setFormState] = useState({ name: '', manufacturer: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadPlatforms = async () => {
    setLoading(true);
    try {
      const data = await retroApi.getPlatforms();
      setPlatforms(data);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPlatforms();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      if (editingId) {
        await retroApi.updatePlatform(editingId, formState);
        setFeedback('Платформу оновлено.');
      } else {
        await retroApi.createPlatform(formState);
        setFeedback('Платформу створено.');
      }
      setEditingId(null);
      setFormState({ name: '', manufacturer: '' });
      await loadPlatforms();
    } catch (submitError) {
      setFeedback(getErrorMessage(submitError));
    }
  };

  const handleDelete = async (platform: Platform) => {
    if (!window.confirm(`Видалити платформу "${platform.name}"?`)) {
      return;
    }

    try {
      await retroApi.deletePlatform(platform.id);
      setFeedback('Платформу видалено.');
      await loadPlatforms();
    } catch (deleteError) {
      setFeedback(getErrorMessage(deleteError));
    }
  };

  if (loading) {
    return <LoadingState message="Завантажуємо платформи..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void loadPlatforms()} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>PLATFORMS CRUD</p>
        <h1>Керування платформами</h1>
      </div>
      <section className={adminStyles.panel}>
        <form className={formStyles.inlineForm} onSubmit={handleSubmit}>
          <label className={formStyles.field}>
            <span>Назва</span>
            <input
              value={formState.name}
              onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
              required
            />
          </label>
          <label className={formStyles.field}>
            <span>Виробник</span>
            <input
              value={formState.manufacturer}
              onChange={(event) =>
                setFormState((current) => ({ ...current, manufacturer: event.target.value }))
              }
              required
            />
          </label>
          <button type="submit" className={formStyles.primaryButton}>
            {editingId ? 'Оновити' : 'Створити'}
          </button>
        </form>
        {feedback && <p className={adminStyles.feedback}>{feedback}</p>}
      </section>

      <section className={adminStyles.panel}>
        <div className={adminStyles.tableWrap}>
          <table className={adminStyles.table}>
            <thead>
              <tr>
                <th>Назва</th>
                <th>Slug</th>
                <th>Виробник</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {platforms.map((platform) => (
                <tr key={platform.id}>
                  <td>{platform.name}</td>
                  <td>{platform.slug}</td>
                  <td>{platform.manufacturer}</td>
                  <td className={adminStyles.actionsCell}>
                    <button
                      type="button"
                      className={formStyles.secondaryButton}
                      onClick={() => {
                        setEditingId(platform.id);
                        setFormState({
                          name: platform.name,
                          manufacturer: platform.manufacturer,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={adminStyles.dangerButton}
                      onClick={() => void handleDelete(platform)}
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
