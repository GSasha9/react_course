import './SearchInput.scss';

interface SearchInputProps {
  city: string;
  setCity: (city: string) => void;
}

function SearchInput({ city, setCity }: SearchInputProps) {
  return (
    <input
      className="search-input"
      type="text"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      placeholder="Enter city"
      aria-label="City"
    />
  );
}

export default SearchInput;
