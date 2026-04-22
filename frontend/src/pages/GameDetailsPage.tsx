import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { retroApi } from '../services/api/retroApi';
import type { Comment, Game } from '../types/models';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/errors';
import { formatRating } from '../utils/format';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import { CommentForm } from '../components/game/CommentForm';
import { CommentList } from '../components/game/CommentList';
import { WishlistButton } from '../components/game/WishlistButton';
import detailStyles from '../styles/detail.module.css';

export const GameDetailsPage = () => {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, wishlist, refreshProfile } = useAuth();
  const [game, setGame] = useState<Game | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadGame = async () => {
    setLoading(true);
    setError('');
    try {
      const gameData = await retroApi.getGameBySlug(slug);
      const commentsData = await retroApi.getGameComments(gameData.id);
      setGame(gameData);
      setComments(commentsData);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGame();
  }, [slug]);

  const handleWishlistToggle = async () => {
    if (!game) {
      return;
    }

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const isWishlisted = wishlist.some((item) => item.game?.id === game.id);

    try {
      if (isWishlisted) {
        await retroApi.removeFromWishlist(game.id);
        setFeedback('Гру видалено зі списку бажаного.');
      } else {
        await retroApi.addToWishlist(game.id);
        setFeedback('Гру додано до списку бажаного.');
      }
      await refreshProfile();
    } catch (wishlistError) {
      setFeedback(getErrorMessage(wishlistError));
    }
  };

  const handleCreateComment = async (content: string) => {
    if (!game) {
      return;
    }

    await retroApi.addComment(game.id, content);
    setFeedback('Коментар успішно додано.');
    await loadGame();
    await refreshProfile();
  };

  const handleEditComment = async (commentId: number, content: string) => {
    await retroApi.updateComment(commentId, content);
    setFeedback('Коментар оновлено.');
    await loadGame();
    await refreshProfile();
  };

  const handleDeleteComment = async (commentId: number) => {
    await retroApi.deleteComment(commentId);
    setFeedback('Коментар видалено.');
    await loadGame();
    await refreshProfile();
  };

  if (loading) {
    return <LoadingState message="Завантажуємо сторінку гри..." />;
  }

  if (error || !game) {
    return <ErrorState message={error || 'Гру не знайдено.'} onRetry={() => void loadGame()} />;
  }

  const isWishlisted = wishlist.some((item) => item.game?.id === game.id);

  return (
    <div className={detailStyles.page}>
      <section className={detailStyles.hero}>
        <img src={game.coverImageUrl} alt={game.title} className={detailStyles.cover} />
        <div className={detailStyles.heroContent}>
          <p className={detailStyles.eyebrow}>GAME DETAILS</p>
          <h1>{game.title}</h1>
          <p className={detailStyles.description}>{game.description}</p>

          <div className={detailStyles.metaGrid}>
            <div>
              <span>Рік</span>
              <strong>{game.releaseYear}</strong>
            </div>
            <div>
              <span>Рейтинг</span>
              <strong>{formatRating(game.rating)} / 10</strong>
            </div>
            <div>
              <span>Розробник</span>
              <strong>{game.developer}</strong>
            </div>
            <div>
              <span>Видавець</span>
              <strong>{game.publisher}</strong>
            </div>
          </div>

          <div className={detailStyles.tagRow}>
            {game.platforms.map((platform) => (
              <span key={platform.id} className={detailStyles.tag}>
                {platform.name}
              </span>
            ))}
            {game.genres.map((genre) => (
              <span key={genre.id} className={detailStyles.tag}>
                {genre.name}
              </span>
            ))}
          </div>

          <div className={detailStyles.actions}>
            <WishlistButton active={isWishlisted} onClick={handleWishlistToggle} />
            {game.downloadUrl && (
              <a href={game.downloadUrl} target="_blank" rel="noreferrer" className={detailStyles.downloadLink}>
                Посилання на скачування
              </a>
            )}
          </div>

          {feedback && <div className={detailStyles.feedback}>{feedback}</div>}
        </div>
      </section>

      <section className={detailStyles.screenshotsSection}>
        <div className={detailStyles.sectionHeader}>
          <h2>Скріншоти</h2>
        </div>
        <div className={detailStyles.screenshotsGrid}>
          {game.screenshots.map((screenshot) => (
            <img key={screenshot} src={screenshot} alt={`${game.title} screenshot`} className={detailStyles.screenshot} />
          ))}
        </div>
      </section>

      <section className={detailStyles.commentsSection}>
        <div className={detailStyles.sectionHeader}>
          <h2>Коментарі спільноти</h2>
          <span>{comments.length} записів</span>
        </div>
        {isAuthenticated ? (
          <CommentForm onSubmit={handleCreateComment} />
        ) : (
          <p className={detailStyles.muted}>
            Щоб залишити коментар, <Link to="/login">увійди до акаунта</Link>.
          </p>
        )}
        <CommentList comments={comments} currentUser={user} onEdit={handleEditComment} onDelete={handleDeleteComment} />
      </section>
    </div>
  );
};
