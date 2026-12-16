import type { UnitsType } from '../../types/units.type';
import SearchInput from '../SearchInput/SearchInput';
import UnitsSelector from '../UnitsSelector/UnitsSelector';
import './SearchPanel.scss';

interface SearchPanelProps {
  city: string;
  setCity: (city: string) => void;
  unit: UnitsType;
  setUnit: (unit: UnitsType) => void;
  onSearch: (city: string) => void;
}

function SearchPanel({ city, setCity, unit, setUnit, onSearch }: SearchPanelProps) {
  return (
    <div className="search-panel">
      <SearchInput city={city} setCity={setCity} />
      <UnitsSelector units={unit} setUnits={setUnit} />
      <button className="search-panel__button" type="button" onClick={() => onSearch(city)}>
        Search
      </button>
    </div>
  );
}

export default SearchPanel;
