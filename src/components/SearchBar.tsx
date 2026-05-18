import { useState, type SubmitEventHandler} from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <div className="nsw-form__group">
        <form className="hero-search__form" onSubmit={handleSubmit} role="search" noValidate>
          <label htmlFor="search-input" className="sr-only">
              Search
          </label>
          <div className="nsw-form__input-group">
              <input
              id="search-input"
              type="search"
              className="search-bar__input nsw-form__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. maps, water, roads, lot, address, land"
              autoComplete="off"
              maxLength={200}
              disabled={isLoading}
              />
              <button
              type="submit"
              className="search-bar__button nsw-button nsw-button--dark"
              disabled={isLoading}
              >
              {isLoading ? 'Searching…' : 'Search'}
              </button>
          </div>
        </form>
    </div>
  );
}
