'use server';

import { fetchPaginatedDebts, pauseDebts, resumeDebts } from "@/services/debts";
import { PaginatedDebts } from "@/types/debt";
import { getUser } from "@/lib/user";
import { devLog } from "@/lib/utils";

interface DebtOperationResult {
  success: boolean;
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
  message: string;
}

// Helper to get the current user's orgId
async function getCurrentUserOrgId(): Promise<string | null> {
  const user = await getUser();
  return user?.org_id || null;
}

// Initial data fetch
export async function fetchInitialData(): Promise<PaginatedDebts> {
  devLog('fetchInitialData called');
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 5,
    cursor: null,
    isNext: true
  });
}

export async function refreshCurrentData(currentCursor: string | null = null, isNext: boolean = true): Promise<PaginatedDebts> {
  devLog('refreshCurrentData called with cursor:', currentCursor, 'isNext:', isNext);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 5,
    cursor: currentCursor,
    isNext
  });
}

export async function fetchNextPage(cursor: string | null): Promise<PaginatedDebts> {
  devLog('fetchNextPage called with cursor:', cursor);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 5,
    cursor,
    isNext: true
  });
}

// Previous page
export async function fetchPrevPage(cursor: string | null): Promise<PaginatedDebts> {
  devLog('fetchPrevPage called with cursor:', cursor);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 5,
    cursor,
    isNext: false
  });
}

// Server action for pausing debts
export async function pauseDebtsAction(debtIds: string[]): Promise<DebtOperationResult> {
  try {
    const result = await pauseDebts({ debtIds });
    
    const hasErrors = result.errorIds.length > 0;
    const hasSuccesses = result.successIds.length > 0;
    
    let message = '';
    if (hasSuccesses && !hasErrors) {
      message = `Successfully paused ${result.successIds.length} debt(s)`;
    } else if (hasSuccesses && hasErrors) {
      message = `Paused ${result.successIds.length} debt(s), failed to pause ${result.errorIds.length} debt(s)`;
    } else {
      message = `Failed to pause all ${result.errorIds.length} debt(s)`;
    }
    
    return {
      success: !hasErrors || hasSuccesses, // Consider partial success as success
      successIds: result.successIds,
      errorIds: result.errorIds,
      errors: result.errors,
      message
    };
  } catch (error) {
    devLog('Failed to pause debts:', error);
    return { 
      success: false, 
      successIds: [],
      errorIds: debtIds,
      errors: [{ id: 'all', message: error instanceof Error ? error.message : 'Failed to pause debts' }],
      message: 'Failed to pause debts'
    };
  }
}

// Server action for resuming debts
export async function resumeDebtsAction(debtIds: string[]): Promise<DebtOperationResult> {
  try {
    const result = await resumeDebts({ debtIds });
    
    const hasErrors = result.errorIds.length > 0;
    const hasSuccesses = result.successIds.length > 0;
    
    let message = '';
    if (hasSuccesses && !hasErrors) {
      message = `Successfully resumed ${result.successIds.length} debt(s)`;
    } else if (hasSuccesses && hasErrors) {
      message = `Resumed ${result.successIds.length} debt(s), failed to resume ${result.errorIds.length} debt(s)`;
    } else {
      message = `Failed to resume all ${result.errorIds.length} debt(s)`;
    }
    
    return {
      success: !hasErrors || hasSuccesses, // Consider partial success as success
      successIds: result.successIds,
      errorIds: result.errorIds,
      errors: result.errors,
      message
    };
  } catch (error) {
    devLog('Failed to resume debts:', error);
    return { 
      success: false, 
      successIds: [],
      errorIds: debtIds,
      errors: [{ id: 'all', message: error instanceof Error ? error.message : 'Failed to resume debts' }],
      message: 'Failed to resume debts'
    };
  }
} 