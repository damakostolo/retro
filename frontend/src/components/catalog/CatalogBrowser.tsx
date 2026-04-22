import { useEffect, useMemo, useState } from 'react';
import { retroApi } from '../../services/api/retroApi';
import type { GameListResponse, Genre, Platform } from '../../types/models';
import { useDebounce } from '../../hooks/useDebounce';
import { getErrorMessage } from '../../utils/errors';
import { CatalogFilters } from './CatalogFilters';
import { GameCard } from './GameCard';
import { LoadingState } from '../common/LoadingState';
import { ErrorState } from '../common/ErrorState';
import { EmptyState } from '../common/EmptyState';
import { Pagination } from '../common/Pagination';
import catalogStyles from '../../styles/catalog.module.css';

interface CatalogBrowserProps {
  title: string;
  subtitle: string;
  limit?: number;
}

const initialFilters = {
  search: '',
  genre: '',
  platform: '',
  year: '',
  developer: '',
  publisher: '',
  sortBy: 'createdAt',
  order: 'desc',
};

export const CatalogBrowser = ({ title, subtitle, limit = 9 }: CatalogBrowserProps) => {
  const [filters, setFilters] = useState(initialFilters);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [response, setResponse] = useState<GameListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(filters.search);

  const years = useMemo(
    () => Array.from({ length: 31 }, (_, index) => 2010 - index).filter((year) => year >= 1980),
    []
  );

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [genresData, platformsData] = await Promise.all([
          retroApi.getGenres(),
          retroApi.getPlatforms(),
        ]);
        setGenres(genresData);
        setPlatforms(platformsData);
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      }
    };

    void loadOptions();
  }, []);

  useEffect(() => {
    const loadGames = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await retroApi.getGames({
          search: debouncedSearch || undefined,
          genre: filters.genre || undefined,
          platform: filters.platform || undefined,
          year: filters.year || undefined,
          developer: filters.developer || undefined,
          publisher: filters.publisher || undefined,
          sortBy: filters.sortBy,
          order: filters.order,
          page,
          limit,
        });
        setResponse(data);
      } catch (loadError) {
        setError(getErrorMessage(loadError));
      } finally {
        setLoading(false);
      }
    };

    void loadGames();
  }, [debouncedSearch, filters.developer, filters.genre, filters.order, filters.platform, filters.publisher, filters.sortBy, filters.year, limit, page]);

  const updateFilter = (name: keyof typeof initialFilters, value: string) => {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  return (
    <section className={catalogStyles.catalogSection}>
      <div className={catalogStyles.sectionHeading}>
        <div>
          <p className={catalogStyles.pageEyebrow}>{subtitle}</p>
          <h2>{title}</h2>
        </div>
        {response && <span className={catalogStyles.resultChip}>{response.pagination.total} games found</span>}
      </div>

      <CatalogFilters
        filters={filters}
        genres={genres}
        platforms={platforms}
        years={years}
        onChange={updateFilter}
        onReset={resetFilters}
      />

      {loading ? (
        <LoadingState message="Оновлюємо каталог..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => setPage((current) => current)} />
      ) : !response || response.items.length === 0 ? (
        <EmptyState
          title="Нічого не знайдено"
          description="Спробуй змінити параметри пошуку або скинути фільтри."
        />
      ) : (
        <>
          <div className={catalogStyles.grid}>
            {response.items.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
          <Pagination
            currentPage={response.pagination.page}
            totalPages={response.pagination.totalPages}
            onChange={setPage}
          />
        </>
      )}
    </section>
  );
};
