import statusStyles from '../../styles/status.module.css';

export const ErrorState = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) => (
  <div className={statusStyles.stateCard}>
    <h3>Сталася помилка</h3>
    <p>{message}</p>
    {onRetry && (
      <button type="button" className={statusStyles.primaryAction} onClick={onRetry}>
        Спробувати ще раз
      </button>
    )}
  </div>
);
