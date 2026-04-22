import statusStyles from '../../styles/status.module.css';

export const LoadingState = ({ message = 'Завантаження...' }: { message?: string }) => (
  <div className={statusStyles.stateCard}>
    <div className={statusStyles.spinner} />
    <p>{message}</p>
  </div>
);
