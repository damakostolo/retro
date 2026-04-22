import { CatalogBrowser } from '../components/catalog/CatalogBrowser';
import catalogStyles from '../styles/catalog.module.css';

export const CatalogPage = () => (
  <div className={catalogStyles.page}>
    <div className={catalogStyles.pageHeader}>
      <p className={catalogStyles.pageEyebrow}>FULL CATALOG</p>
      <h1>Повний каталог ретроігор</h1>
      <p>
        Пошук, комбінована фільтрація, сортування та пагінація працюють через backend API, щоб
        проєкт був готовий до реальної демонстрації.
      </p>
    </div>
    <CatalogBrowser title="Усі доступні ігри" subtitle="BROWSE & FILTER" />
  </div>
);
