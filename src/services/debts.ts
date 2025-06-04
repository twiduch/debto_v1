import { OPHELOS_API_URL } from '@/lib/constants';
import getAccessToken from './access_token';
import { getOphelosOrgId } from './org_mapping';
import { PaginatedDebts } from '@/types/debt';
import { parseLinkHeader, extractCursorFromUrl } from './data/cursor-pagination';
import { devLog } from '@/lib/utils';

interface PaginatedDebtsParams {
  orgId: string | null;
  limit?: number;
  cursor?: string | null;
  isNext?: boolean;
  accountNumber?: string | null;
}

export interface DebtStatusResult {
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
}

export async function fetchPaginatedDebts(params: PaginatedDebtsParams): Promise<PaginatedDebts> {
  devLog('fetchPaginatedDebts called with params:', params);
  
  if (!params.orgId) {
    return {
      data: [],
      next_cursor: null,
      prev_cursor: null,
      total_count: 0
    };
  }
  
  const { orgId, limit = 5, cursor, isNext = true, accountNumber } = params;
  const ophelosOrgId = getOphelosOrgId(orgId);
  
  let query = `organisation_id=${ophelosOrgId}`;
  if (accountNumber) {
    query += ` AND account_number:${accountNumber}`;
  }
  
  let url = `${OPHELOS_API_URL}/debts/search?query=${encodeURIComponent(query)}&expand[]=customer&limit=${limit}`;

  if (cursor) {
    url += `&${isNext ? 'after' : 'before'}=${cursor}`;
    devLog('Added cursor to URL:', `${isNext ? 'after' : 'before'}=${cursor}`);
  }
  
  devLog("Final URL:", url);

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${await getAccessToken()}`
  };
  
  const response = await fetch(url, { headers });
  const data = await response.json();
  
  // Extract pagination info from headers
  const linkHeader = response.headers.get('Link');
  const totalCount = response.headers.get('X-Total-Count');
  const links = parseLinkHeader(linkHeader);
  
  devLog('Link header:', linkHeader);
  devLog('Parsed links:', links);
  
  // Extract cursors from the Link header
  const nextCursor = links.next ? extractCursorFromUrl(links.next) : null;
  const prevCursor = links.prev ? extractCursorFromUrl(links.prev, 'before') : null;
  
  devLog('Extracted cursors - next:', nextCursor, 'prev:', prevCursor);
  devLog('Response data count:', data.data?.length);

  return {
    data: data.data,
    next_cursor: nextCursor,
    prev_cursor: prevCursor,
    total_count: totalCount ? parseInt(totalCount, 10) : 0
  };
}

async function updateDebtStatus(debtIds: string[], action: 'pause' | 'resume' | 'withdraw'): Promise<DebtStatusResult> {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${await getAccessToken()}`
  };

  const result: DebtStatusResult = {
    successIds: [],
    errorIds: [],
    errors: []
  };

  for (const debtId of debtIds) {
    try {
      const url = `${OPHELOS_API_URL}/debts/${debtId}/${action}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers
      });
      
      if (!response.ok) {
        const errorMessage = `Failed to ${action} debt ${debtId}: ${response.statusText}`;
        devLog(errorMessage);
        result.errorIds.push(debtId);
        result.errors.push({ id: debtId, message: errorMessage });
      } else {
        devLog(`Successfully ${action}d debt: ${debtId}`);
        result.successIds.push(debtId);
      }
    } catch (error) {
      const errorMessage = `Error ${action}ing debt ${debtId}: ${error instanceof Error ? error.message : 'Unknown error'}`;
      devLog(errorMessage, error);
      result.errorIds.push(debtId);
      result.errors.push({ id: debtId, message: errorMessage });
    }
  }

  return result;
}

export async function pauseDebts({ debtIds }: { debtIds: string[] }): Promise<DebtStatusResult> {
  return updateDebtStatus(debtIds, 'pause');
}

export async function resumeDebts({ debtIds }: { debtIds: string[] }): Promise<DebtStatusResult> {
  return updateDebtStatus(debtIds, 'resume');
}

export async function withdrawDebts({ debtIds }: { debtIds: string[] }): Promise<DebtStatusResult> {
  return updateDebtStatus(debtIds, 'withdraw');
}


