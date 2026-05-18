import type { PortalItem } from '../types/portal';
import { ResultItem } from './ResultItem';
import { DEFAULT_QUERY } from '../services/portalApi';

interface ResultListProps {
  items: PortalItem[];
  total: number;
  query: string;
  start: number;
}

export function ResultList({ items, total, query, start }: ResultListProps) {
  if (items.length === 0) {
    return (
      <div className="nsw-in-page-alert nsw-in-page-alert--info">
        <span className="material-icons nsw-material-icons nsw-in-page-alert__icon" aria-hidden="true">info</span>
        <div className="nsw-in-page-alert__content">
          <p className="nsw-h5">No items found that meet your criteria. Try changing your search term "{query}" to show more items.</p>
        </div>
      </div>
    );
  }

  return (
    <section className="nsw-container">
      <div className="nsw-layout">
        <div className="nsw-results-bar">
          <p className="nsw-results-bar__info">
            Showing <strong>{start}</strong> to <strong>{Math.min(start + items.length - 1, total)}</strong> of <strong>{total.toLocaleString()}</strong> results
            {query !== DEFAULT_QUERY && <> for <strong>"{query}"</strong></>}
          </p>
          <div className="nsw-results-bar__sorting">

          </div>
        </div>
        
        <div className="nsw-search-results" aria-label="Results">
          {items.map((item) => (
            <ResultItem key={item.id} item={item} />
          ))}
        </div>
      </div>
      
    </section>
  );
}
