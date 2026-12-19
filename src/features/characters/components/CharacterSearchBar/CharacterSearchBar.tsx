import styles from './CharacterSearchBar.module.scss';

interface CharacterSearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearch: (query: string) => void;
}

function CharacterSearchBar({
  searchQuery,
  setSearchQuery,
  handleSearch,
}: CharacterSearchBarProps) {
  return (
    <form
      className={styles.searchBar}
      onSubmit={(e) => {
        e.preventDefault();
        handleSearch(searchQuery);
      }}
    >
      <input
        className={styles.input}
        type="text"
        value={searchQuery}
        placeholder="Search characters"
        aria-label="Search characters"
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}

export default CharacterSearchBar;
