export const unitsName = {
  metric: 'metric',
  imperial: 'imperial',
} as const;

export type UnitsType = keyof typeof unitsName;
