import type { UnitsType } from '../../types/units.type';
import './UnitsSelector.scss';

interface UnitsSelectorProps {
  units: UnitsType;
  setUnits: (units: UnitsType) => void;
}

function UnitsSelector({ units, setUnits }: UnitsSelectorProps) {
  return (
    <div className="units-selector">
      <select
        className="units-selector__control"
        value={units}
        onChange={(e) => setUnits(e.target.value as UnitsType)}
        aria-label="Units"
      >
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
    </div>
  );
}

export default UnitsSelector;
