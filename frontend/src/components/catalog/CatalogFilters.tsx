import type { ChangeEvent } from 'react';
import type { Genre, Platform } from '../../types/models';
import formStyles from '../../styles/forms.module.css';
import catalogStyles from '../../styles/catalog.module.css';

interface FiltersState {
  search: string;
  genre: string;
  platform: string;
  year: string;
  developer: string;
  publisher: string;
  sortBy: string;
  order: string;
}

interface CatalogFiltersProps {
  filters: FiltersState;
  genres: Genre[];
  platforms: Platform[];
  years: number[];
  onChange: (name: keyof FiltersState, value: string) => void;
  onReset: () => void;
}

export const CatalogFilters = ({
  filters,
  genres,
  platforms,
  years,
  onChange,
  onReset,
}: CatalogFiltersProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onChange(event.target.name as keyof FiltersState, event.target.value);
  };

  return (
    <section className={catalogStyles.filtersPanel}>
      <div className={catalogStyles.filtersHeading}>
        <div>
          <p className={catalogStyles.panelEyebrow}>SEARCH + FILTER</p>
          <h3>Налаштуй каталог під себе</h3>
        </div>
        <button type="button" className={formStyles.secondaryButton} onClick={onReset}>
          Скинути
        </button>
      </div>

      <div className={catalogStyles.filtersGrid}>
        <label className={formStyles.field}>
          <span>Пошук</span>
          <input
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Наприклад, Chrono Trigger"
          />
        </label>
        <label className={formStyles.field}>
          <span>Платформа</span>
          <select name="platform" value={filters.platform} onChange={handleChange}>
            <option value="">Усі</option>
            {platforms.map((platform) => (
              <option key={platform.id} value={platform.slug}>
                {platform.name}
              </option>
            ))}
          </select>
        </label>
        <label className={formStyles.field}>
          <span>Жанр</span>
          <select name="genre" value={filters.genre} onChange={handleChange}>
            <option value="">Усі</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.slug}>
                {genre.name}
              </option>
            ))}
          </select>
        </label>
        <label className={formStyles.field}>
          <span>Рік</span>
          <select name="year" value={filters.year} onChange={handleChange}>
            <option value="">Усі</option>
            {years.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>
        </label>
        <label className={formStyles.field}>
          <span>Розробник</span>
          <input
            name="developer"
            value={filters.developer}
            onChange={handleChange}
            placeholder="Nintendo, Konami..."
          />
        </label>
        <label className={formStyles.field}>
          <span>Видавець</span>
          <input
            name="publisher"
            value={filters.publisher}
            onChange={handleChange}
            placeholder="Square, Sega..."
          />
        </label>
        <label className={formStyles.field}>
          <span>Сортувати за</span>
          <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
            <option value="createdAt">Новизна в каталозі</option>
            <option value="title">Назва</option>
            <option value="year">Рік</option>
            <option value="rating">Рейтинг</option>
          </select>
        </label>
        <label className={formStyles.field}>
          <span>Порядок</span>
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="desc">За спаданням</option>
            <option value="asc">За зростанням</option>
          </select>
        </label>
      </div>
    </section>
  );
};
