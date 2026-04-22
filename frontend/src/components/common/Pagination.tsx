import statusStyles from '../../styles/status.module.css';

export const Pagination = ({
  currentPage,
  totalPages,
  onChange,
}: {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}) => {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).slice(
    Math.max(currentPage - 3, 0),
    Math.max(currentPage - 3, 0) + 5
  );

  return (
    <div className={statusStyles.pagination}>
      <button
        type="button"
        className={statusStyles.paginationButton}
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Назад
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`${statusStyles.paginationButton} ${
            page === currentPage ? statusStyles.paginationButtonActive : ''
          }`}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className={statusStyles.paginationButton}
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Далі
      </button>
    </div>
  );
};
