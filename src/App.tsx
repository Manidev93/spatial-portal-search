import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultList } from './components/ResultList';
import { Pagination } from './components/Pagination';
import { searchPortal, PAGE_SIZE, DEFAULT_QUERY } from './services/portalApi';
import type { PortalItem } from './types/portal';
import nswLogo from './assets/nsw_logo.svg';
import './App.css';


type SearchStatus = 'loading' | 'success' | 'error';

export default function App() {
  const [status, setStatus] = useState<SearchStatus>('loading');
  const [results, setResults] = useState<PortalItem[]>([]);
  const [total, setTotal] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastQuery, setLastQuery] = useState(DEFAULT_QUERY);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = async (query: string, page = 1) => {
    const resolvedQuery = query.trim() || DEFAULT_QUERY;
    setStatus('loading');
    setErrorMessage('');
    setLastQuery(resolvedQuery);
    setCurrentPage(page);


    try {
      const data = await searchPortal(resolvedQuery, (page - 1) * PAGE_SIZE + 1);
      setResults(data.results);
      setTotal(data.total);
      setStatus('success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
      );
      setStatus('error');
      setResults([]);
    }
  };

  const handlePageChange = (page: number) => handleSearch(lastQuery, page);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  useEffect(() => {
    searchPortal(DEFAULT_QUERY, 1)
      .then(data => {
        setResults(data.results);
        setTotal(data.total);
        setStatus('success');
      })
      .catch(err => {
        setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
        setStatus('error');
      });
  }, []);

  return (
    <div className="app">
      {/* NSW Government header bar */}
      <header className="nsw-header">
        <div className="nsw-masthead">
          <div className="nsw-container">A NSW Government website</div>
        </div>
        <div className="nsw-header__container">
          <div className="nsw-header__inner">
            <div className="nsw-header__main">
              <div className="nsw-header__waratah">
                <img src={nswLogo} alt="NSW Government logo" className="nsw-header__logo" />
                <span className="sr-only">NSW Government</span>
              </div>
              <div className="nsw-header__name">
                <div className="nsw-header__title">
                  Spatial Collaboration Portal
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="app__main" id="main-content">
        <div className="nsw-container">
          <div className="nsw-m-y-lg">
            <h1 className="nsw-h2">Portal Search</h1>
            <SearchBar onSearch={handleSearch} isLoading={status === 'loading'} />

            {status === 'loading' && (
              <div className="nsw-loader">
                <span aria-hidden="true" className="nsw-loader__circle nsw-loader__circle"></span>
                <span role="status" className="nsw-loader__label">Loading</span>
              </div>
            )}

            {status === 'error' && (
              <div className="app__error nsw-in-page-alert nsw-in-page-alert--error" role="alert">
                  <span className="material-icons nsw-in-page-alert__icon" aria-hidden="true">error</span>
                  <div className="nsw-in-page-alert__content">
                      <h4 className="nsw-in-page-alert__title">Something went wrong</h4>
                      <p>{errorMessage}</p>
                  </div>
              </div>
            )}

            {status === 'success' && (
              <>
              <ResultList items={results} total={total} query={lastQuery} start={(currentPage - 1) * PAGE_SIZE +1 }/>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
              </>
            )}
          </div>
          
        </div>
      </main>

      {/* Footer with data source attribution */}
      <footer className="nsw-footer">
        <div className="nsw-footer__lower">
          <div className="nsw-container">
            <p>
              Data sourced from the{' '}
              <a
                href="https://portal.spatial.nsw.gov.au"
                target="_blank"
                rel="noopener noreferrer"
              >
                NSW Spatial Collaboration Portal.
              </a> <br />
              &copy; State of New South Wales (Spatial Services, a business unit of the Department
              of Customer Service NSW).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
