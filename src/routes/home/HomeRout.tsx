import { useEffect, useState } from 'react';
import CharacterSearchBar from '../../features/characters/components/CharacterSearchBar/CharacterSearchBar';
import { searchCharacters } from '../../features/characters/api/characterApi';
import CharacterList from '../../features/characters/components/CharacterList/CharacterList';
import type {
  Character,
  characterApiResponse,
} from '../../features/characters/types/character.types';
import styles from './HomeRout.module.scss';
import CharacterPagination from '../../features/characters/components/CharacterPagination/CharacterPagination';
import { useSearchParams } from 'react-router';
import ErrorComponent from '../../components/ErrorComponent/ErrorComponent';

export default function HomeRout() {
  const [query, setQuery] = useState<string>('');
  const [searchResponse, setSearchResponse] = useState<characterApiResponse | null>(null);
  const [searchResult, setSearchResult] = useState<Character[] | []>([]);
  const [searchParams, setSerachParams] = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string>('');
  const currentPage = searchParams.get('page');
  const searchQuery = searchParams.get('search') ?? '';

  useEffect(() => {
    if (!currentPage) {
      setSerachParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', '1');
          return next;
        },
        { replace: true },
      );

      return;
    }
    const fetchCharacters = async () => {
      try {
        const data = await searchCharacters(currentPage, searchQuery);
        if (data) setSearchResponse(data);
        if (data.results) {
          setSearchResult(data.results);
        }
      } catch (error) {
        if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Something went wrong');
        }
      }
    };

    fetchCharacters();
  }, [currentPage, searchQuery]);

  function handleSearch(query: string) {
    setQuery(query);

    setSerachParams((prev) => {
      if (query === '') {
        prev.delete('search');
      } else {
        prev.set('search', query);
      }

      prev.set('page', '1');
      return prev;
    });
  }

  return (
    <section className={styles.page}>
      <CharacterSearchBar query={query} setQuery={setQuery} handleSearch={handleSearch} />
      <CharacterList data={searchResult}></CharacterList>
      {searchResponse && (
        <CharacterPagination
          count={searchResponse.info.count}
          pages={searchResponse.info.pages}
          currentPage={Number(currentPage)}
          setSearchParams={setSerachParams}
        />
      )}
      {errorMessage && (
        <ErrorComponent errorMessage={errorMessage} setErrorMessage={setErrorMessage} />
      )}
    </section>
  );
}
