import { useState } from 'react';
import formStyles from '../../styles/forms.module.css';

export const CommentForm = ({
  onSubmit,
  initialValue = '',
  submitLabel = 'Опублікувати коментар',
}: {
  onSubmit: (value: string) => Promise<void>;
  initialValue?: string;
  submitLabel?: string;
}) => {
  const [value, setValue] = useState(initialValue);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!value.trim()) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(value.trim());
      if (!initialValue) {
        setValue('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={formStyles.stackedForm} onSubmit={handleSubmit}>
      <label className={formStyles.field}>
        <span>Коментар</span>
        <textarea
          rows={4}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Поділись думкою про гру..."
        />
      </label>
      <button type="submit" className={formStyles.primaryButton} disabled={submitting}>
        {submitting ? 'Зберігаємо...' : submitLabel}
      </button>
    </form>
  );
};
