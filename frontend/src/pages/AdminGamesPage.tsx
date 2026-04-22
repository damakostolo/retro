import { useEffect, useMemo, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { Game, Genre, Platform } from '../types/models';
import { getErrorMessage } from '../utils/errors';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import formStyles from '../styles/forms.module.css';
import adminStyles from '../styles/admin.module.css';

interface GameFormState {
  title: string;
  description: string;
  releaseYear: string;
  developer: string;
  publisher: string;
  coverImageUrl: string;
  downloadUrl: string;
  rating: string;
  featured: boolean;
  screenshots: string;
  genreIds: number[];
  platformIds: number[];
}

const initialForm: GameFormState = {
  title: '',
  description: '',
  releaseYear: '1990',
  developer: '',
  publisher: '',
  coverImageUrl: '',
  downloadUrl: '',
  rating: '8.5',
  featured: false,
  screenshots: '',
  genreIds: [],
  platformIds: [],
};

const mapGameToForm = (game: Game): GameFormState => ({
  title: game.title,
  description: game.description,
  releaseYear: String(game.releaseYear),
  developer: game.developer,
  publisher: game.publisher,
  coverImageUrl: game.coverImageUrl,
  downloadUrl: game.downloadUrl || '',
  rating: String(game.rating),
  featured: game.featured,
  screenshots: game.screenshots.join(', '),
  genreIds: game.genres.map((genre) => genre.id),
  platformIds: game.platforms.map((platform) => platform.id),
});

export const AdminGamesPage = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [formState, setFormState] = useState<GameFormState>(initialForm);

  const formTitle = useMemo(
    () => (editingGame ? `Редагування: ${editingGame.title}` : 'Додати нову гру'),
    [editingGame]
  );

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [gamesData, genresData, platformsData] = await Promise.all([
        retroApi.getGames({ limit: 100, page: 1, sortBy: 'title', order: 'asc' }),
        retroApi.getGenres(),
        retroApi.getPlatforms(),
      ]);
      setGames(gamesData.items);
      setGenres(genresData);
      setPlatforms(platformsData);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const toggleSelection = (key: 'genreIds' | 'platformIds', id: number) => {
    setFormState((current) => ({
      ...current,
      [key]: current[key].includes(id)
        ? current[key].filter((entry) => entry !== id)
        : [...current[key], id],
    }));
  };

  const resetForm = () => {
    setEditingGame(null);
    setFormState(initialForm);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const payload = {
        title: formState.title,
        description: formState.description,
        releaseYear: Number(formState.releaseYear),
        developer: formState.developer,
        publisher: formState.publisher,
        coverImageUrl: formState.coverImageUrl,
        downloadUrl: formState.downloadUrl,
        rating: Number(formState.rating),
        featured: formState.featured,
        screenshots: formState.screenshots
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean),
        genreIds: formState.genreIds,
        platformIds: formState.platformIds,
      };

      if (editingGame) {
        await retroApi.updateGame(editingGame.id, payload);
        setFeedback('Гру оновлено.');
      } else {
        await retroApi.createGame(payload);
        setFeedback('Гру створено.');
      }

      resetForm();
      await loadData();
    } catch (submitError) {
      setFeedback(getErrorMessage(submitError));
    }
  };

  const handleDelete = async (game: Game) => {
    if (!window.confirm(`Видалити гру "${game.title}"?`)) {
      return;
    }

    try {
      await retroApi.deleteGame(game.id);
      setFeedback('Гру видалено.');
      await loadData();
    } catch (deleteError) {
      setFeedback(getErrorMessage(deleteError));
    }
  };

  if (loading) {
    return <LoadingState message="Завантажуємо дані ігор..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void loadData()} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>GAMES CRUD</p>
        <h1>Керування іграми</h1>
      </div>

      <section className={adminStyles.panel}>
        <div className={adminStyles.panelHeader}>
          <h2>{formTitle}</h2>
          {editingGame && (
            <button type="button" className={formStyles.secondaryButton} onClick={resetForm}>
              Скасувати редагування
            </button>
          )}
        </div>
        <form className={formStyles.stackedForm} onSubmit={handleSubmit}>
          <div className={adminStyles.formGrid}>
            <label className={formStyles.field}>
              <span>Назва</span>
              <input
                value={formState.title}
                onChange={(event) => setFormState((current) => ({ ...current, title: event.target.value }))}
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Рік</span>
              <input
                type="number"
                value={formState.releaseYear}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, releaseYear: event.target.value }))
                }
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Розробник</span>
              <input
                value={formState.developer}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, developer: event.target.value }))
                }
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Видавець</span>
              <input
                value={formState.publisher}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, publisher: event.target.value }))
                }
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Обкладинка URL</span>
              <input
                type="url"
                value={formState.coverImageUrl}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, coverImageUrl: event.target.value }))
                }
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Download URL</span>
              <input
                type="url"
                value={formState.downloadUrl}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, downloadUrl: event.target.value }))
                }
              />
            </label>
            <label className={formStyles.field}>
              <span>Рейтинг</span>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formState.rating}
                onChange={(event) => setFormState((current) => ({ ...current, rating: event.target.value }))}
                required
              />
            </label>
            <label className={formStyles.field}>
              <span>Скріншоти через кому</span>
              <input
                value={formState.screenshots}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, screenshots: event.target.value }))
                }
                placeholder="https://..., https://..."
              />
            </label>
          </div>

          <label className={formStyles.field}>
            <span>Опис</span>
            <textarea
              rows={5}
              value={formState.description}
              onChange={(event) =>
                setFormState((current) => ({ ...current, description: event.target.value }))
              }
              required
            />
          </label>

          <div className={adminStyles.selectionGrid}>
            <div className={adminStyles.checkboxGroup}>
              <h3>Жанри</h3>
              {genres.map((genre) => (
                <label key={genre.id} className={adminStyles.checkboxItem}>
                  <input
                    type="checkbox"
                    checked={formState.genreIds.includes(genre.id)}
                    onChange={() => toggleSelection('genreIds', genre.id)}
                  />
                  <span>{genre.name}</span>
                </label>
              ))}
            </div>
            <div className={adminStyles.checkboxGroup}>
              <h3>Платформи</h3>
              {platforms.map((platform) => (
                <label key={platform.id} className={adminStyles.checkboxItem}>
                  <input
                    type="checkbox"
                    checked={formState.platformIds.includes(platform.id)}
                    onChange={() => toggleSelection('platformIds', platform.id)}
                  />
                  <span>{platform.name}</span>
                </label>
              ))}
            </div>
          </div>

          <label className={adminStyles.inlineCheck}>
            <input
              type="checkbox"
              checked={formState.featured}
              onChange={(event) =>
                setFormState((current) => ({ ...current, featured: event.target.checked }))
              }
            />
            <span>Позначити як популярну гру</span>
          </label>

          {feedback && <p className={adminStyles.feedback}>{feedback}</p>}
          <button type="submit" className={formStyles.primaryButton}>
            {editingGame ? 'Зберегти зміни' : 'Створити гру'}
          </button>
        </form>
      </section>

      <section className={adminStyles.panel}>
        <div className={adminStyles.panelHeader}>
          <h2>Поточний список ігор</h2>
          <span>{games.length} записів</span>
        </div>
        <div className={adminStyles.tableWrap}>
          <table className={adminStyles.table}>
            <thead>
              <tr>
                <th>Назва</th>
                <th>Рік</th>
                <th>Рейтинг</th>
                <th>Платформи</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {games.map((game) => (
                <tr key={game.id}>
                  <td>{game.title}</td>
                  <td>{game.releaseYear}</td>
                  <td>{game.rating.toFixed(1)}</td>
                  <td>{game.platforms.map((platform) => platform.name).join(', ')}</td>
                  <td className={adminStyles.actionsCell}>
                    <button
                      type="button"
                      className={formStyles.secondaryButton}
                      onClick={() => {
                        setEditingGame(game);
                        setFormState(mapGameToForm(game));
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={adminStyles.dangerButton}
                      onClick={() => void handleDelete(game)}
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
