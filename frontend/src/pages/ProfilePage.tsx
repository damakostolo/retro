import { useEffect, useState } from 'react';
import { GameCard } from '../components/catalog/GameCard';
import { useAuth } from '../hooks/useAuth';
import { formatDate } from '../utils/format';
import { getErrorMessage } from '../utils/errors';
import formStyles from '../styles/forms.module.css';
import profileStyles from '../styles/profile.module.css';
import { EmptyState } from '../components/common/EmptyState';

export const ProfilePage = () => {
  const { user, wishlist, comments, updateProfile } = useAuth();
  const [formState, setFormState] = useState({
    username: user?.username || '',
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setFormState({
      username: user?.username || '',
      email: user?.email || '',
      avatarUrl: user?.avatarUrl || '',
    });
  }, [user]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await updateProfile(formState);
      setFeedback('Профіль успішно оновлено.');
    } catch (updateError) {
      setFeedback(getErrorMessage(updateError));
    }
  };

  return (
    <div className={profileStyles.page}>
      <section className={profileStyles.hero}>
        <div className={profileStyles.profileCard}>
          <img
            src={user?.avatarUrl || 'https://placehold.co/140x140/0f172a/ffffff?text=USER'}
            alt={user?.username || 'user avatar'}
            className={profileStyles.avatar}
          />
          <div>
            <p className={profileStyles.eyebrow}>MY PROFILE</p>
            <h1>{user?.username}</h1>
            <p>{user?.email}</p>
            <span>Акаунт створено: {user ? formatDate(user.createdAt) : '-'}</span>
          </div>
        </div>
        <form className={formStyles.stackedForm} onSubmit={handleSubmit}>
          <label className={formStyles.field}>
            <span>Username</span>
            <input
              value={formState.username}
              onChange={(event) =>
                setFormState((current) => ({ ...current, username: event.target.value }))
              }
            />
          </label>
          <label className={formStyles.field}>
            <span>Email</span>
            <input
              type="email"
              value={formState.email}
              onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label className={formStyles.field}>
            <span>Avatar URL</span>
            <input
              type="url"
              value={formState.avatarUrl}
              onChange={(event) =>
                setFormState((current) => ({ ...current, avatarUrl: event.target.value }))
              }
            />
          </label>
          {feedback && <p className={profileStyles.feedback}>{feedback}</p>}
          <button type="submit" className={formStyles.primaryButton}>
            Оновити профіль
          </button>
        </form>
      </section>

      <section className={profileStyles.section}>
        <div className={profileStyles.sectionHeader}>
          <h2>Мій wishlist</h2>
          <span>{wishlist.length} ігор</span>
        </div>
        {wishlist.length === 0 ? (
          <EmptyState
            title="Wishlist порожній"
            description="Додай кілька ігор зі сторінки деталей, щоб швидко повернутися до них."
          />
        ) : (
          <div className={profileStyles.grid}>
            {wishlist
              .filter((entry) => entry.game)
              .map((entry) => (
                <GameCard key={entry.id} game={entry.game!} />
              ))}
          </div>
        )}
      </section>

      <section className={profileStyles.section}>
        <div className={profileStyles.sectionHeader}>
          <h2>Мої коментарі</h2>
          <span>{comments.length} записів</span>
        </div>
        {comments.length === 0 ? (
          <EmptyState
            title="Коментарів ще немає"
            description="Увійди в улюблену сторінку гри та залиш свій перший відгук."
          />
        ) : (
          <div className={profileStyles.commentList}>
            {comments.map((comment) => (
              <article key={comment.id} className={profileStyles.commentCard}>
                <div>
                  <strong>{comment.game?.title || 'Без гри'}</strong>
                  <span>{formatDate(comment.createdAt)}</span>
                </div>
                <p>{comment.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
