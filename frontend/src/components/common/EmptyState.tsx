import statusStyles from '../../styles/status.module.css';

export const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className={statusStyles.stateCard}>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);
