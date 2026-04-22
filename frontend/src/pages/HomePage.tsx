import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { retroApi } from '../services/api/retroApi';
import type { Game } from '../types/models';
import { GameCard } from '../components/catalog/GameCard';
import { CatalogBrowser } from '../components/catalog/CatalogBrowser';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import { getErrorMessage } from '../utils/errors';
import homeStyles from '../styles/home.module.css';
import statusStyles from '../styles/status.module.css';

export const HomePage = () => {
  const [featuredGames, setFeaturedGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadFeaturedGames = async () => {
      setLoading(true);
      try {
        const data = await retroApi.getGames({
          featured: true,
          sortBy: 'rating',
          order: 'desc',
          limit: 6,
          page: 1,
        });
        setFeaturedGames(data.items);
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    };

    void loadFeaturedGames();
  }, []);

  return (
    <div className={homeStyles.page}>
      <section className={homeStyles.hero}>
        <div className={homeStyles.heroCopy}>
          <p className={homeStyles.heroEyebrow}>RETRO ARCADE PORTAL</p>
          <h1>Каталогізуй, відкривай і запускай легенди минулих поколінь.</h1>
          <p className={homeStyles.heroText}>
            Retro Vault поєднує чистий сучасний UI з атмосферою олдскульних аркад: каталог,
            пошук, wishlist, коментарі та швидкий перехід до онлайн-доступу або завантаження.
          </p>
          <div className={homeStyles.heroActions}>
            <Link to="/catalog" className={statusStyles.primaryAction}>
              Відкрити каталог
            </Link>
            <a href="#popular" className={homeStyles.heroSecondary}>
              Перейти до популярного
            </a>
          </div>
        </div>
        <div className={homeStyles.heroPanel}>
          <div>
            <span>20+</span>
            <p>Тестових ретроігор</p>
          </div>
          <div>
            <span>7</span>
            <p>Платформ для фільтрації</p>
          </div>
          <div>
            <span>JWT</span>
            <p>Захищені особисті сценарії</p>
          </div>
        </div>
      </section>

      <section id="popular" className={homeStyles.featuredSection}>
        <div className={homeStyles.sectionHead}>
          <div>
            <p className={homeStyles.heroEyebrow}>POPULAR PICKS</p>
            <h2>Ігри, з яких зручно почати демонстрацію</h2>
          </div>
        </div>

        {loading ? (
          <LoadingState message="Завантажуємо популярні ігри..." />
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          <div className={homeStyles.featuredGrid}>
            {featuredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>

      <CatalogBrowser title="Живий каталог ретроігор" subtitle="DISCOVER THE LIBRARY" limit={6} />
    </div>
  );
};
