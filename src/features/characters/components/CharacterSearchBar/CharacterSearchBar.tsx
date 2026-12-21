import styles from './CharacterSearchBar.module.scss';

interface CharacterSearchBarProps {
  query: string;
  setQuery: (query: string) => void;
  handleSearch: (query: string) => void;
}

function CharacterSearchBar({ query, setQuery, handleSearch }: CharacterSearchBarProps) {
  return (
    <form
      className={styles.searchBar}
      onSubmit={(e) => {
        e.preventDefault();
        handleSearch(query);
      }}
    >
      <input
        className={styles.input}
        type="text"
        value={query}
        placeholder="Search characters"
        aria-label="Search characters"
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}

export default CharacterSearchBar;
