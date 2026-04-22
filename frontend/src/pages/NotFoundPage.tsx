import { Link } from 'react-router-dom';
import statusStyles from '../styles/status.module.css';

export const NotFoundPage = () => (
  <div className={statusStyles.stateCard}>
    <h1>404</h1>
    <p>Сторінку не знайдено. Можливо, вона була переміщена або URL введений з помилкою.</p>
    <Link to="/" className={statusStyles.primaryAction}>
      На головну
    </Link>
  </div>
);
