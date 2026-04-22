import { Link } from 'react-router-dom';
import statusStyles from '../styles/status.module.css';

export const NotAuthorizedPage = () => (
  <div className={statusStyles.stateCard}>
    <h1>Доступ заборонено</h1>
    <p>У тебе немає прав для перегляду цієї сторінки.</p>
    <Link to="/" className={statusStyles.primaryAction}>
      Повернутися на головну
    </Link>
  </div>
);
