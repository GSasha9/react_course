import type { SavedLocationState, SavedLocationAction } from '../../reducers/savedLocationReducer';
import SavedLocationItem from '../SavedLocationItem/SavedLocationItem';
import './SavedLocations.scss';

interface SavedLocationsProps {
  locations: SavedLocationState[];
  dispatch: React.Dispatch<SavedLocationAction>;
}

function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  return (
    <section className="saved-locations">
      <div className="saved-locations__header">
        <h2>Saved locations</h2>

        {locations.length > 0 && <span>{locations.length}</span>}
      </div>

      {locations.length === 0 ? (
        <p className="saved-locations__empty">No saved locations yet.</p>
      ) : (
        <ul className="saved-locations__list">
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default SavedLocations;
