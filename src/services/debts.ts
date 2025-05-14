import { OPHELOS_API_URL } from '@/lib/constants';
import getAccessToken from './access_token';
import { getOphelosOrgId } from './org_mapping';
import { PaginatedDebts } from '@/types/debt';
import { parseLinkHeader, extractCursorFromUrl } from './data/cursor-pagination';
import { devLog } from '@/lib/utils';

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${await getAccessToken()}`
}

interface PaginatedDebtsParams {
  orgId: string | null;
  limit?: number;
  cursor?: string | null;
  isNext?: boolean; 
}

export async function fetchPaginatedDebts(params: PaginatedDebtsParams): Promise<PaginatedDebts> {
  if (!params.orgId) {
    return {
      data: [],
      next_cursor: null,
      prev_cursor: null,
      total_count: 0
    };
  }
  
  const { orgId, limit = 20, cursor, isNext = true } = params;
  const ophelosOrgId = getOphelosOrgId(orgId);
  
  // Build the URL with cursor parameters if available
  let url = `${OPHELOS_API_URL}/debts/search?query=organisation_id=${ophelosOrgId}&expand[]=customer&limit=${limit}`;
  
  if (cursor) {
    url += `&${isNext ? 'after' : 'before'}=${cursor}`;
  }
  
  const response = await fetch(url, { headers });
  const data = await response.json();
  
  // Extract pagination info from headers
  const linkHeader = response.headers.get('Link');
  const totalCount = response.headers.get('X-Total-Count');
  const links = parseLinkHeader(linkHeader);
  
  // Extract cursors from the Link header
  const nextCursor = links.next ? extractCursorFromUrl(links.next) : null;
  const prevCursor = links.prev ? extractCursorFromUrl(links.prev, 'before') : null;
  devLog("access token from app", await getAccessToken())
  devLog("data", data)

  return {
    data: data.data,
    next_cursor: nextCursor,
    prev_cursor: prevCursor,
    total_count: totalCount ? parseInt(totalCount, 10) : 0
  };
}
