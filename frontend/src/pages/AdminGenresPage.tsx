import { useEffect, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { Genre } from '../types/models';
import { getErrorMessage } from '../utils/errors';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import formStyles from '../styles/forms.module.css';
import adminStyles from '../styles/admin.module.css';

export const AdminGenresPage = () => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadGenres = async () => {
    setLoading(true);
    try {
      const data = await retroApi.getGenres();
      setGenres(data);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGenres();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      if (editingId) {
        await retroApi.updateGenre(editingId, { name });
        setFeedback('Жанр оновлено.');
      } else {
        await retroApi.createGenre({ name });
        setFeedback('Жанр створено.');
      }
      setName('');
      setEditingId(null);
      await loadGenres();
    } catch (submitError) {
      setFeedback(getErrorMessage(submitError));
    }
  };

  const handleDelete = async (genre: Genre) => {
    if (!window.confirm(`Видалити жанр "${genre.name}"?`)) {
      return;
    }

    try {
      await retroApi.deleteGenre(genre.id);
      setFeedback('Жанр видалено.');
      await loadGenres();
    } catch (deleteError) {
      setFeedback(getErrorMessage(deleteError));
    }
  };

  if (loading) {
    return <LoadingState message="Завантажуємо жанри..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void loadGenres()} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>GENRES CRUD</p>
        <h1>Керування жанрами</h1>
      </div>
      <section className={adminStyles.panel}>
        <form className={formStyles.inlineForm} onSubmit={handleSubmit}>
          <label className={formStyles.field}>
            <span>Назва жанру</span>
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <button type="submit" className={formStyles.primaryButton}>
            {editingId ? 'Оновити' : 'Створити'}
          </button>
          {editingId && (
            <button
              type="button"
              className={formStyles.secondaryButton}
              onClick={() => {
                setEditingId(null);
                setName('');
              }}
            >
              Скасувати
            </button>
          )}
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
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {genres.map((genre) => (
                <tr key={genre.id}>
                  <td>{genre.name}</td>
                  <td>{genre.slug}</td>
                  <td className={adminStyles.actionsCell}>
                    <button
                      type="button"
                      className={formStyles.secondaryButton}
                      onClick={() => {
                        setEditingId(genre.id);
                        setName(genre.name);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={adminStyles.dangerButton}
                      onClick={() => void handleDelete(genre)}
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
