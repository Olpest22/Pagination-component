import styles from './Pagination.module.css';

function buildPages(total, current) {
  if (total === 1) return [1];
  if (total === 2) return [1, 2];
  if (total === 3) return [1, 2, 3];
  if (total === 4) return [1, 2, 3, 4];
  if (total === 5) return [1, 2, 3, 4, 5];

  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total];
  } else if (current >= total - 3) {
    return [1, '...', total-4, total-3, total-2, total-1, total];
  } else {
    return [1, '...', current-1, current, current+1, '...', total];
  }
}

export default function Pagination({ total, current, onChange }) {
  const pages = buildPages(total, current);

  return (
    <nav className={styles.pagination}>
      {pages.map((page, i) =>
        page === '...' ? (
          <span key={i} className={styles.dots}>…</span>
        ) : (
          <button
            key={i}
            className={page === current ? styles.active : styles.btn}
            onClick={() => onChange(page)}
          >
            {page}
          </button>
        )
      )}
    </nav>
  );
}