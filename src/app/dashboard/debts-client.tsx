'use client';

import { useTransition, useState, useCallback, useEffect } from 'react';
import DebtsTable from "@/components/debts-table";
import { PaginatedDebts } from "@/types/debt";
import { fetchInitialData, fetchNextPage, fetchPrevPage, refreshCurrentData } from './actions';
import { devLog } from '@/lib/utils';

export default function DebtsClient() {
  const [paginatedDebts, setPaginatedDebts] = useState<PaginatedDebts | null>(null);
  const [currentPageCursor, setCurrentPageCursor] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadInitialData = async () => {
      try {
        devLog('Loading initial data...');
        const data = await fetchInitialData();
        if (isMounted) {
          setPaginatedDebts(data);
          setIsInitialLoading(false);
        }
      } catch (error) {
        devLog('Error loading initial data:', error);
        if (isMounted) {
          setIsInitialLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);
  
  const handleRefresh = useCallback((): void => {
    if (!paginatedDebts) return;
    
    devLog('Refreshing with cursor:', currentPageCursor);
    startTransition(async () => {
      const refreshedData = await refreshCurrentData(currentPageCursor, true);
      setPaginatedDebts(refreshedData);
    });
  }, [currentPageCursor, paginatedDebts]);
  
  const handleNext = useCallback((): void => {
    if (!paginatedDebts?.next_cursor) return;
    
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
  }, [paginatedDebts]);

  const handlePrevious = useCallback((): void => {
    if (!paginatedDebts?.prev_cursor) return;
    
    devLog('Going to previous page with cursor:', paginatedDebts.prev_cursor);
    
    startTransition(async () => {
      const prevData = await fetchPrevPage(paginatedDebts.prev_cursor);
      setPaginatedDebts(prevData);
      setCurrentPageCursor(null);
    });
  }, [paginatedDebts]);

  // Show loading state during initial load
  if (isInitialLoading) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading debts...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if no data loaded
  if (!paginatedDebts) {
    return (
      <div className="container mx-auto py-6">
        <div className="text-center py-8">
          <p className="text-muted-foreground">Failed to load debts. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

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