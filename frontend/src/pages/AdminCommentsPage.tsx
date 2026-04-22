import { useEffect, useState } from 'react';
import { retroApi } from '../services/api/retroApi';
import type { Comment } from '../types/models';
import { getErrorMessage } from '../utils/errors';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import { formatDate } from '../utils/format';
import adminStyles from '../styles/admin.module.css';

export const AdminCommentsPage = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadComments = async () => {
    setLoading(true);
    try {
      const data = await retroApi.getAllComments();
      setComments(data);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadComments();
  }, []);

  const handleDelete = async (comment: Comment) => {
    if (!window.confirm('Видалити цей коментар?')) {
      return;
    }

    try {
      await retroApi.deleteComment(comment.id);
      setFeedback('Коментар видалено.');
      await loadComments();
    } catch (deleteError) {
      setFeedback(getErrorMessage(deleteError));
    }
  };

  if (loading) {
    return <LoadingState message="Завантажуємо коментарі..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void loadComments()} />;
  }

  return (
    <div className={adminStyles.page}>
      <div className={adminStyles.pageHeader}>
        <p className={adminStyles.eyebrow}>COMMENT MODERATION</p>
        <h1>Модерація коментарів</h1>
      </div>
      {feedback && <p className={adminStyles.feedback}>{feedback}</p>}
      <section className={adminStyles.panel}>
        <div className={adminStyles.tableWrap}>
          <table className={adminStyles.table}>
            <thead>
              <tr>
                <th>Користувач</th>
                <th>Гра</th>
                <th>Коментар</th>
                <th>Дата</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment) => (
                <tr key={comment.id}>
                  <td>{comment.user?.username || 'Unknown'}</td>
                  <td>{comment.game?.title || 'Без гри'}</td>
                  <td>{comment.content}</td>
                  <td>{formatDate(comment.createdAt)}</td>
                  <td className={adminStyles.actionsCell}>
                    <button
                      type="button"
                      className={adminStyles.dangerButton}
                      onClick={() => void handleDelete(comment)}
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
