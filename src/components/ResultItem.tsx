import { useState } from 'react';
import type { PortalItem } from '../types/portal';
import { getThumbnailUrl } from '../services/portalApi';
import './ResultItem.css';

interface ResultItemProps {
    item: PortalItem;
}


export function ResultItem({ item }: ResultItemProps) {
  const [imgError, setImgError] = useState(false);

  const thumbnailUrl =
    item.thumbnail && !imgError ? getThumbnailUrl(item.id, item.thumbnail) : null;

  const portalItemUrl = `https://portal.spatial.nsw.gov.au/portal/home/item.html?id=${encodeURIComponent(item.id)}`;

  return (
    <div className="nsw-list-item nsw-list-item--block-item">
      {thumbnailUrl && (
        <div className="nsw-list-item__image">
          <img
            className="result-item__thumbnail"
            src={thumbnailUrl}
            alt=""
            width={80}
            height={53}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
      )}
      <div className="nsw-list-item__content">
        <a
          className="nsw-list-item__title"
          href={portalItemUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.title}
        </a>
        <div className="nsw-list-item__info">
          <span className="nsw-list-item__label"><strong>{item.type}</strong></span>
          {item.owner && (
            <span> by {item.owner}</span>
          )}
        </div>
        {item.snippet && (
          <p className="nsw-list-item__copy">{item.snippet}</p>
        )}
      </div>
    </div>
  );
}
