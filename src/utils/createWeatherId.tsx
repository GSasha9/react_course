import type { Units } from '../reducers/savedLocationReducer';

export function createWeatherId(
  name: string,
  latitude: number,
  longitude: number,
  units: Units,
  temperature: number,
  code: number,
  time: string,
): string {
  return JSON.stringify([name, latitude, longitude, units, temperature, code, time]);
}
