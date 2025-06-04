'use server';

import { fetchPaginatedDebts, pauseDebts, resumeDebts, withdrawDebts } from "@/services/debts";
import { PaginatedDebts } from "@/types/debt";
import { getUser } from "@/lib/user";
import { devLog } from "@/lib/utils";
import { TABLE_SIZE } from "@/lib/constants";

interface DebtOperationResult {
  success: boolean;
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
  message: string;
}

async function getCurrentUserOrgId(): Promise<string | null> {
  const user = await getUser();
  return user?.org_id || null;
}

async function changeDebtOperationAction(
  debtIds: string[],
  operation: 'pause' | 'resume' | 'withdraw',
  serviceFunction: (params: { debtIds: string[] }) => Promise<{
    successIds: string[];
    errorIds: string[];
    errors: { id: string; message: string }[];
  }>
): Promise<DebtOperationResult> {
  try {
    const result = await serviceFunction({ debtIds });
    
    const hasErrors = result.errorIds.length > 0;
    const hasSuccesses = result.successIds.length > 0;
    
    const operationPastTense = operation === 'pause' ? 'paused' : operation === 'resume' ? 'resumed' : 'closed';
    const operationInfinitive = operation === 'withdraw' ? 'close' : operation;
    
    let message = '';
    if (hasSuccesses && !hasErrors) {
      message = `Successfully ${operationPastTense} ${result.successIds.length} debt(s)`;
    } else if (hasSuccesses && hasErrors) {
      message = `${operationPastTense.charAt(0).toUpperCase() + operationPastTense.slice(1)} ${result.successIds.length} debt(s), failed to ${operationInfinitive} ${result.errorIds.length} debt(s)`;
    } else {
      message = `Failed to ${operationInfinitive} all ${result.errorIds.length} debt(s)`;
    }
    
    return {
      success: !hasErrors || hasSuccesses, // Consider partial success as success
      successIds: result.successIds,
      errorIds: result.errorIds,
      errors: result.errors,
      message
    };
  } catch (error) {
    devLog(`Failed to ${operation} debts:`, error);
    return { 
      success: false, 
      successIds: [],
      errorIds: debtIds,
      errors: [{ id: 'all', message: error instanceof Error ? error.message : `Failed to ${operation} debts` }],
      message: `Failed to ${operation} debts`
    };
  }
}

export async function refreshCurrentData(currentCursor: string | null = null, isNext: boolean = true, accountNumber?: string | null): Promise<PaginatedDebts> {
  devLog('refreshCurrentData called with cursor:', currentCursor, 'isNext:', isNext, 'accountNumber:', accountNumber);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: TABLE_SIZE,
    cursor: currentCursor,
    isNext,
    accountNumber
  });
}

export async function fetchNextPage(cursor: string | null, accountNumber?: string | null): Promise<PaginatedDebts> {
  devLog('fetchNextPage called with cursor:', cursor, 'accountNumber:', accountNumber);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: TABLE_SIZE,
    cursor,
    isNext: true,
    accountNumber
  });
}

// Previous page
export async function fetchPrevPage(cursor: string | null, accountNumber?: string | null): Promise<PaginatedDebts> {
  devLog('fetchPrevPage called with cursor:', cursor, 'accountNumber:', accountNumber);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: TABLE_SIZE,
    cursor,
    isNext: false,
    accountNumber
  });
}

// Server action for pausing debts
export async function pauseDebtsAction(debtIds: string[]): Promise<DebtOperationResult> {
  return changeDebtOperationAction(debtIds, 'pause', pauseDebts);
}

// Server action for resuming debts
export async function resumeDebtsAction(debtIds: string[]): Promise<DebtOperationResult> {
  return changeDebtOperationAction(debtIds, 'resume', resumeDebts);
}

// Server action for withdrawing/closing debts
export async function withdrawDebtsAction(debtIds: string[]): Promise<DebtOperationResult> {
  return changeDebtOperationAction(debtIds, 'withdraw', withdrawDebts);
} 

export async function searchAccountNumberAction(accountNumber: string): Promise<PaginatedDebts> {
  devLog('searchAccountNumberAction called with accountNumber:', accountNumber);
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: TABLE_SIZE,
    accountNumber
  });
}