'use client';

import { useTransition, useState, useCallback, useEffect } from 'react';
import DebtsTable from "@/components/debts-table";
import { PaginatedDebts } from "@/types/debt";
import { fetchNextPage, fetchPrevPage, refreshCurrentData } from './actions';
import { devLog } from '@/lib/utils';

export default function DebtsClient() {
  const [paginatedDebts, setPaginatedDebts] = useState<PaginatedDebts | null>(null);
  const [originalDebts, setOriginalDebts] = useState<PaginatedDebts | null>(null);
  const [currentPageCursor, setCurrentPageCursor] = useState<string | null>(null);
  const [currentSearchTerm, setCurrentSearchTerm] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadInitialData = async () => {
      try {
        devLog('Loading initial data...');
        const data = await refreshCurrentData(null, true);
        if (isMounted) {
          setPaginatedDebts(data);
          setOriginalDebts(data);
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
    
    startTransition(async () => {
      const refreshedData = await refreshCurrentData(currentPageCursor, true, currentSearchTerm);
      setPaginatedDebts(refreshedData);
      if (!currentSearchTerm) {
        // Only update original data if we're not in search mode
        setOriginalDebts(refreshedData);
      }
    });
  }, [currentPageCursor, currentSearchTerm, paginatedDebts]);
  
  const handleNext = useCallback((): void => {
    if (!paginatedDebts?.next_cursor) return;
    
    startTransition(async () => {
      const nextData = await fetchNextPage(paginatedDebts.next_cursor, currentSearchTerm);
      setPaginatedDebts(nextData);
      setCurrentPageCursor(paginatedDebts.next_cursor);
    });
  }, [paginatedDebts, currentSearchTerm]);

  const handlePrevious = useCallback((): void => {
    if (!paginatedDebts?.prev_cursor) return;
    
    devLog('Going to previous page with cursor:', paginatedDebts.prev_cursor, 'searchTerm:', currentSearchTerm);
    
    startTransition(async () => {
      const prevData = await fetchPrevPage(paginatedDebts.prev_cursor, currentSearchTerm);
      setPaginatedDebts(prevData);
      setCurrentPageCursor(null);
    });
  }, [paginatedDebts, currentSearchTerm]);

  const handleSearchChange = useCallback((): void => {
    devLog('Search term is changing, clearing cursor');
    setCurrentPageCursor(null);
  }, []);

  const handleSearch = useCallback((searchResults: PaginatedDebts, searchTerm: string): void => {
    devLog('Search results received:', searchResults, 'searchTerm:', searchTerm);
    setCurrentSearchTerm(searchTerm);
    setPaginatedDebts(searchResults);
    setCurrentPageCursor(null); // Reset pagination cursor for search results
  }, []);

  const handleClearSearch = useCallback((): void => {
    devLog('Clearing search, returning to original data');
    setCurrentSearchTerm(null);
    if (originalDebts) {
      setPaginatedDebts(originalDebts);
      setCurrentPageCursor(null);
    }
  }, [originalDebts]);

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
        onSearch={handleSearch}
        onSearchChange={handleSearchChange}
        onClearSearch={handleClearSearch}
      />
    </div>
  );
} 