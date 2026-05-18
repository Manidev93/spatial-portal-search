import type {PortalSearchResponse} from '../types/portal';

const PORTAL_BASE_URL = 'https://portal.spatial.nsw.gov.au/portal'
const SEARCH_ENDPOINT = '/api/sharing/rest/search'
export const PAGE_SIZE = 10;

// Default query text when the user loads the page first time
export const DEFAULT_QUERY =
  'orgid:0123456789ABCDEF' +
  ' -type:"Code Attachment"' +
  ' -type:"Featured Items"' +
  ' -type:"Symbol Set"' +
  ' -type:"Color Set"' +
  ' -type:"Windows Viewer Add In"' +
  ' -type:"Windows Viewer Configuration"' +
  ' -type:"Map Area"' +
  ' -typekeywords:"MapAreaPackage"';


// Construct a thumbnail URL for the item ID and thumbnail name
export function getThumbnailUrl(itemId: string, thumbnail: string): string {
    return `${PORTAL_BASE_URL}/sharing/rest/content/items/${encodeURIComponent(itemId)}/info/${thumbnail}`;
}


// Perform a search query against the portal API with error handling
export async function searchPortal(query: string, start = 1): Promise<PortalSearchResponse> {
    const trimmedQuery = query.trim();
    if(!trimmedQuery) {
        throw new Error('Search query cannot be empty');
    }

    const params = new URLSearchParams({
        f: 'pjson',
        q: trimmedQuery,
        num: String(PAGE_SIZE),
        start: String(start),
        sortField: 'relevance',
        sortOrder: 'desc'
    });

    let response: Response;
    try {
        // Use fetch and GET method to retrieve search results.
        response = await fetch(`${SEARCH_ENDPOINT}?${params.toString()}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });
    }
    catch {
        throw new Error('Unable to reach the portal. Check your network connection and try again.');
    }

    if (!response.ok) {
        throw new Error(`Request failed (HTTP ${response.status}). Please try again.`);
    }

    const data: PortalSearchResponse = await response.json();

    if (data.error){
        throw new Error(data.error.message ?? 'The Portal returned an error. Please try again later.');
    }

    return data;
}