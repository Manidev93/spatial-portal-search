export interface PortalItem {
    id: string;
    title: string;
    type: string;
    owner: string;
    snippet: string;
    thumbnail: string | null;
    url: string | null;
}

export interface PortalSearchResponse {
    total: number;
    start: number;
    num: number;
    nextStart: number;
    results: PortalItem[];
    error?: {
        code: number;
        message: string;
    };
}