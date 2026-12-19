import type { Character } from '../../types/character.types';
import styles from './CharacterCard.module.scss';

interface DetailRowProps {
  label: string;
  value: string | number;
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className={styles.detailRow}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

interface CharacterHeadingProps {
  name: string;
  status: string;
  statusClassName: string;
}

function CharacterHeading({ name, status, statusClassName }: CharacterHeadingProps) {
  return (
    <div className={styles.heading}>
      <h3 className={styles.name}>{name}</h3>
      <span className={`${styles.status} ${statusClassName}`}>
        <span className={styles.statusDot} aria-hidden="true" />
        {status}
      </span>
    </div>
  );
}

function CharacterCard({
  id,
  name,
  status,
  species,
  type,
  gender,
  origin,
  location,
  image,
  episode,
  created,
}: Character) {
  const normalizedStatus = status.toLowerCase();
  const statusClassName =
    normalizedStatus === 'alive'
      ? styles.alive
      : normalizedStatus === 'dead'
        ? styles.dead
        : styles.unknown;
  const createdAt = new Date(created).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <li className={styles.card} data-character-id={id}>
      <img className={styles.image} src={image} alt={name} />

      <div className={styles.content}>
        <CharacterHeading name={name} status={status} statusClassName={statusClassName} />

        <dl className={styles.details}>
          <DetailRow label="Species" value={type ? `${species} — ${type}` : species} />
          <DetailRow label="Gender" value={gender} />
          <DetailRow label="Origin" value={origin.name} />
          <DetailRow label="Location" value={location.name} />
          <DetailRow label="Episodes" value={episode.length} />
          <DetailRow label="Created" value={createdAt} />
        </dl>
      </div>
    </li>
  );
}

export default CharacterCard;
