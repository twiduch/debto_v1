'use client';

import { useTransition, useState, useCallback } from 'react';
import DebtsTable from "@/components/debts-table";
import { PaginatedDebts } from "@/types/debt";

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
  const [isPending, startTransition] = useTransition();
  
  const handleNext = useCallback((): void => {
    if (!paginatedDebts.next_cursor) return;
    
    // Use transition for pending UI state
    startTransition(async () => {
      const nextData = await fetchNextPage(paginatedDebts.next_cursor);
      setPaginatedDebts(nextData);
    });
  }, [paginatedDebts.next_cursor, fetchNextPage]);

  const handlePrevious = useCallback((): void => {
    if (!paginatedDebts.prev_cursor) return;
    
    startTransition(async () => {
      const prevData = await fetchPrevPage(paginatedDebts.prev_cursor);
      setPaginatedDebts(prevData);
    });
  }, [paginatedDebts.prev_cursor, fetchPrevPage]);

  const handlePause = useCallback((): void => {
    console.log("handlePause");
  }, []);

  const handleResume = useCallback((): void => {
    console.log("handleResume");
  }, []); 

  return (
    <div className={isPending ? "opacity-50" : ""}>
      <DebtsTable 
        paginatedDebts={paginatedDebts} 
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
} 