'use server';

import { fetchPaginatedDebts } from "@/services/debts";
import { PaginatedDebts } from "@/types/debt";
import { getUser } from "@/lib/user";

// Helper to get the current user's orgId
async function getCurrentUserOrgId(): Promise<string | null> {
  const user = await getUser();
  return user?.org_id || null;
}

// Initial data fetch
export async function fetchInitialData(): Promise<PaginatedDebts> {
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 20,
    cursor: null,
    isNext: true
  });
}

// Next page
export async function fetchNextPage(cursor: string | null): Promise<PaginatedDebts> {
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 20,
    cursor,
    isNext: true
  });
}

// Previous page
export async function fetchPrevPage(cursor: string | null): Promise<PaginatedDebts> {
  const orgId = await getCurrentUserOrgId();
  return fetchPaginatedDebts({
    orgId,
    limit: 20,
    cursor,
    isNext: false
  });
} 