import type { MouseEvent } from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}


function getPageNumbers(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const delta = 2;
  const pages: (number | 'ellipsis')[] = [1];

  const rangeStart = Math.max(2, currentPage - delta);
  const rangeEnd = Math.min(totalPages - 1, currentPage + delta);

  if (rangeStart > 2) pages.push('ellipsis');
  for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
  if (rangeEnd < totalPages - 1) pages.push('ellipsis');

  pages.push(totalPages);
  return pages;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  function handleClick(e: MouseEvent, page: number) {
    e.preventDefault();
    if (page !== currentPage) onPageChange(page);
  }

  return (
    <nav className="nsw-pagination" aria-label="Pagination">
      <ul>
        <li>
          <a
            className={`nsw-icon-button${isFirst ? ' disabled' : ''}`}
            href="#"
            aria-disabled={isFirst}
            onClick={(e) => { e.preventDefault(); if (!isFirst) onPageChange(currentPage - 1); }}
          >
            <span className="material-icons nsw-material-icons" aria-hidden="true">
              keyboard_arrow_left
            </span>
            <span className="sr-only">Previous</span>
          </a>
        </li>

        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <li key={`ellipsis-${index}`}>
              <span aria-hidden="true">…</span>
            </li>
          ) : (
            <li key={page}>
              <a
                href="#"
                className={page === currentPage ? 'active' : undefined}
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={(e) => handleClick(e, page)}
              >
                <span className="sr-only">Page </span>
                {page}
              </a>
            </li>
          )
        )}

        <li>
          <a
            className={`nsw-icon-button${isLast ? ' disabled' : ''}`}
            href="#"
            aria-disabled={isLast}
            onClick={(e) => { e.preventDefault(); if (!isLast) onPageChange(currentPage + 1); }}
          >
            <span className="material-icons nsw-material-icons" aria-hidden="true">
              keyboard_arrow_right
            </span>
            <span className="sr-only">Next</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
