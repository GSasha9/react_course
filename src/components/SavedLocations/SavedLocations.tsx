import type { SavedLocationState, SavedLocationAction } from '../../reducers/savedLocationReducer';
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
            <li key={location.id} className="saved-locations__item">
              <div className="saved-locations__content">
                <h3>{location.name}</h3>

                {location.weather && (
                  <div className="saved-locations__weather">
                    <p className="saved-locations__temperature">
                      {location.weather.tempC}
                      <span>{location.units === 'metric' ? '°C' : '°F'}</span>
                    </p>
                    <p className="saved-locations__updated">
                      Updated{' '}
                      {new Date(location.weather.fetchedAt).toLocaleTimeString('en-EN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                )}

                {location.status === 'loading' && (
                  <p className="saved-locations__status">Updating weather...</p>
                )}

                {location.status === 'error' && (
                  <p
                    className="saved-locations__status saved-locations__status--error"
                    role="alert"
                  >
                    {location.error}
                  </p>
                )}
              </div>

              <div className="saved-locations__actions">
                <button
                  type="button"
                  disabled={location.status === 'loading'}
                  onClick={() =>
                    dispatch({
                      type: 'refetch',
                      payload: { id: location.id },
                    })
                  }
                >
                  Refresh
                </button>

                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'delete',
                      payload: { id: location.id },
                    })
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SavedLocations;
