export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface WeatherData {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SavedLocationState {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherData;
  status: Status;
  error?: string;
}

export type SavedLocationAction =
  | { type: 'save'; payload: SavedLocationState }
  | { type: 'refetch'; payload: { id: string } }
  | { type: 'delete'; payload: { id: string } }
  | { type: 'loading'; payload: { id: string } }
  | { type: 'success'; payload: { id: string; weather: WeatherData } }
  | { type: 'error'; payload: { id: string; error: string } };

function savedLocationReducer(
  state: SavedLocationState[],
  action: SavedLocationAction,
): SavedLocationState[] {
  switch (action.type) {
    case 'save':
      return state.some((el) => el.id === action.payload.id) ? state : [...state, action.payload];
    case 'refetch':
      return state.map((el) => (el.id === action.payload.id ? { ...el, status: 'loading' } : el));
    case 'delete':
      return state.filter((el) => el.id !== action.payload.id);
    case 'loading':
      return state.map((el) =>
        el.id === action.payload.id ? { ...el, status: 'loading', error: undefined } : el,
      );
    case 'success':
      return state.map((el) =>
        el.id === action.payload.id
          ? {
              ...el,
              weather: action.payload.weather,
              status: 'success',
              error: undefined,
            }
          : el,
      );

    case 'error':
      return state.map((el) =>
        el.id === action.payload.id
          ? {
              ...el,
              status: 'error',
              error: action.payload.error,
            }
          : el,
      );

    default:
      return state;
  }
}

export default savedLocationReducer;
