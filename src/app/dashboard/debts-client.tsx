'use client';

import { useTransition, useState, useCallback } from 'react';
import DebtsTable from "@/components/debts-table";
import { PaginatedDebts } from "@/types/debt";
import { refreshCurrentData } from './actions';
import { devLog } from '@/lib/utils';

interface DebtsClientProps {
  initialData: PaginatedDebts;
  fetchNextPage: (cursor: string | null) => Promise<PaginatedDebts>;
  fetchPrevPage: (cursor: string | null) => Promise<PaginatedDebts>;
}

export default function DebtsClient({ 
  initialData, 
  fetchNextPage,
  fetchPrevPage 
}: DebtsClientProps) {
  const [paginatedDebts, setPaginatedDebts] = useState<PaginatedDebts>(initialData);
  const [currentPageCursor, setCurrentPageCursor] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  
  const handleRefresh = useCallback((): void => {
    devLog('Refreshing with cursor:', currentPageCursor);
    startTransition(async () => {
      const refreshedData = await refreshCurrentData(currentPageCursor, true);
      setPaginatedDebts(refreshedData);
    });
  }, [currentPageCursor]);
  
  const handleNext = useCallback((): void => {
    if (!paginatedDebts.next_cursor) return;
    
    devLog('Going to next page with cursor:', paginatedDebts.next_cursor);
    devLog('Current page data:', { 
      total_count: paginatedDebts.total_count,
      data_length: paginatedDebts.data.length,
      prev_cursor: paginatedDebts.prev_cursor,
      next_cursor: paginatedDebts.next_cursor 
    });
    
    startTransition(async () => {
      const nextData = await fetchNextPage(paginatedDebts.next_cursor);
      devLog('Next page received:', {
        total_count: nextData.total_count,
        data_length: nextData.data.length,
        prev_cursor: nextData.prev_cursor,
        next_cursor: nextData.next_cursor
      });
      setPaginatedDebts(nextData);
      setCurrentPageCursor(paginatedDebts.next_cursor);
    });
  }, [paginatedDebts.next_cursor, fetchNextPage]);

  const handlePrevious = useCallback((): void => {
    if (!paginatedDebts.prev_cursor) return;
    
    devLog('Going to previous page with cursor:', paginatedDebts.prev_cursor);
    
    startTransition(async () => {
      const prevData = await fetchPrevPage(paginatedDebts.prev_cursor);
      setPaginatedDebts(prevData);
      setCurrentPageCursor(null);
    });
  }, [paginatedDebts.prev_cursor, fetchPrevPage]);

  return (
    <div className={isPending ? "opacity-50" : ""}>
      <DebtsTable 
        paginatedDebts={paginatedDebts} 
        onNext={handleNext}
        onPrevious={handlePrevious}
        onRefresh={handleRefresh}
      />
    </div>
  );
} 