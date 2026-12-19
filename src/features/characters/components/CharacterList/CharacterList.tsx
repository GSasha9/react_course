import type { Character } from '../../types/character.types';
import CharacterCard from '../CharacterCard/CharacterCard';
import styles from './CharacterList.module.scss';

interface CharacterListProps {
  data: Character[];
}

function CharacterList({ data }: CharacterListProps) {
  return (
    <ul className={styles.list}>
      {data.map((el) => (
        <CharacterCard key={el.id} {...el} />
      ))}
    </ul>
  );
}

export default CharacterList;
