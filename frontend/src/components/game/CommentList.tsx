import { useState } from 'react';
import type { Comment, User } from '../../types/models';
import { formatDate } from '../../utils/format';
import { CommentForm } from './CommentForm';
import detailStyles from '../../styles/detail.module.css';

export const CommentList = ({
  comments,
  currentUser,
  onEdit,
  onDelete,
}: {
  comments: Comment[];
  currentUser: User | null;
  onEdit: (commentId: number, content: string) => Promise<void>;
  onDelete: (commentId: number) => Promise<void>;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);

  if (comments.length === 0) {
    return <p className={detailStyles.muted}>Поки що коментарів немає. Будь першим.</p>;
  }

  return (
    <div className={detailStyles.commentList}>
      {comments.map((comment) => {
        const canManage =
          currentUser && (currentUser.role === 'ADMIN' || currentUser.id === comment.user?.id);

        return (
          <article key={comment.id} className={detailStyles.commentCard}>
            <div className={detailStyles.commentHeader}>
              <div>
                <strong>{comment.user?.username || 'Unknown user'}</strong>
                <span>{formatDate(comment.createdAt)}</span>
              </div>
              {canManage && (
                <div className={detailStyles.commentActions}>
                  <button type="button" onClick={() => setEditingId(comment.id)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Видалити цей коментар?')) {
                        void onDelete(comment.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            {editingId === comment.id ? (
              <CommentForm
                initialValue={comment.content}
                submitLabel="Оновити коментар"
                onSubmit={async (value) => {
                  await onEdit(comment.id, value);
                  setEditingId(null);
                }}
              />
            ) : (
              <p>{comment.content}</p>
            )}
          </article>
        );
      })}
    </div>
  );
};
