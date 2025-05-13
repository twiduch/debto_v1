import { OPHELOS_API_URL } from '@/lib/constants';
import getAccessToken from './access_token';
import { getOphelosOrgId } from './org_mapping';
import { Debt } from '@/types/debt';
import { cache } from 'react';

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${await getAccessToken()}`
}

// Function to fetch debts data - this is the actual implementation
async function fetchDebts(orgId: string): Promise<Debt[]> {
  const ophelosOrgId = getOphelosOrgId(orgId);
  
  const debts = await fetch(
    `${OPHELOS_API_URL}/debts/search?query=organisation_id=${ophelosOrgId}&expand[]=customer&limit=1`,
    { headers }
  );
  const data = await debts.json();
  return data.data;
}

// Cached version of the function using React's cache
export const getDebts = cache(async (orgId: string | undefined): Promise<Debt[]> => {
  if (!orgId) {
    return [];
  }
  
  return fetchDebts(orgId);
});

// Function to fetch paginated debts with cursor support
export async function fetchPaginatedDebts(params: {
  orgId: string;
  limit?: number;
  cursor?: string | null;
  isNext?: boolean;
}): Promise<{
  data: Debt[];
  next_cursor?: string | null;
  prev_cursor?: string | null;
}> {
  const { orgId, limit = 10, cursor, isNext = true } = params;
  const ophelosOrgId = getOphelosOrgId(orgId);
  
  // Build the URL with cursor parameters if available
  let url = `${OPHELOS_API_URL}/debts/search?query=organisation_id=${ophelosOrgId}&expand[]=customer&limit=${limit}`;
  
  if (cursor) {
    url += `&${isNext ? 'starting_after' : 'ending_before'}=${cursor}`;
  }
  
  const response = await fetch(url, { headers });
  const data = await response.json();
  
  return {
    data: data.data,
    next_cursor: data.has_more ? data.data[data.data.length - 1]?.id : null,
    prev_cursor: cursor ? data.data[0]?.id : null
  };
}
