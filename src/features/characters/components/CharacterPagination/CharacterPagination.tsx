import { visiblePages } from './utils/visiblePages';
import styles from './CharacterPagination.module.scss';
import type { SetURLSearchParams } from 'react-router';

interface CharacterPaginationProps {
  count: number;
  pages: number;
  currentPage: number;
  setSearchParams: SetURLSearchParams;
}

type direction = 'forward' | 'backward';

function CharacterPagination({ pages, currentPage, setSearchParams }: CharacterPaginationProps) {
  console.log(currentPage);
  function handleClick(direction: direction) {
    let page = direction === 'forward' ? ++currentPage : --currentPage;

    setSearchParams((prev) => {
      prev.set('page', page.toString());
      return prev;
    });

    console.log(currentPage);
  }
  const pagesForRender = visiblePages(currentPage, pages);
  return (
    <nav className={styles.pagination} aria-label="Character pagination">
      <button
        className={styles.control}
        type="button"
        disabled={currentPage === 1}
        onClick={() => handleClick('backward')}
      >
        Prev
      </button>
      <ul className={styles.pages}>
        {pagesForRender.map((el, index) =>
          el === '...' ? (
            <li className={styles.ellipsis} key={`${index}${el}`}>
              {el}
            </li>
          ) : (
            <li className={el === currentPage ? styles.active : styles.page} key={el}>
              {el}
            </li>
          ),
        )}
      </ul>

      <button
        className={styles.control}
        type="button"
        disabled={currentPage === pages}
        onClick={() => handleClick('forward')}
      >
        Next
      </button>
    </nav>
  );
}

export default CharacterPagination;
