import { useEffect } from 'react';
import { getWeather } from '../../api/weather';
import type { SavedLocationState, SavedLocationAction } from '../../reducers/savedLocationReducer';

interface SavedLocationItemProps {
  location: SavedLocationState;
  dispatch: React.Dispatch<SavedLocationAction>;
}

function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const result = await getWeather(
          location.latitude,
          location.longitude,
          location.units,
          controller.signal,
        );

        if (controller.signal.aborted) return;

        dispatch({
          type: 'success',
          payload: {
            id: location.id,
            weather: {
              tempC: result.current.temperature_2m,
              code: result.current.weather_code,
              fetchedAt: Date.now(),
            },
          },
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        dispatch({
          type: 'error',
          payload: {
            id: location.id,
            error: error instanceof Error ? error.message : 'Something went wrong',
          },
        });
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    location.status,
    dispatch,
  ]);

  return (
    <li className="saved-locations__item">
      <div className="saved-locations__content">
        <h3>{location.name}</h3>

        {location.weather && (
          <div className="saved-locations__weather">
            <p className="saved-locations__temperature">
              {location.weather.tempC}
              <span>{location.units === 'metric' ? '°C' : '°F'}</span>
            </p>

            <p className="saved-locations__status">{location.status}</p>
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
          <p className="saved-locations__status saved-locations__status--error" role="alert">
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
  );
}

export default SavedLocationItem;
