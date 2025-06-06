'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import DebtControls from "./debt-controls";
import CaseStatusBadge from "./case-status-badge";
import ResultDialog from "./result-dialog";
import ConfirmationDialog from "./confirmation-dialog";
import DebtDetailsDialog from "./debt-details-dialog";
import { PaginatedDebts } from "@/types/debt";
import { Debt } from "@/types/debt";
import PaginationControls from "./pagination-controls";
import { useState, useEffect, useRef } from "react";
import { createHandlers } from "./handlers";
import { transformDebtsToListItems, truncateText } from "./transformers";

interface DebtOperationResult {
  success: boolean;
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
  message: string;
}

interface DebtsTableProps {
  paginatedDebts: PaginatedDebts;
  onNext: () => void;
  onPrevious: () => void;
  onRefresh: () => void;
  onSearch?: (results: PaginatedDebts, searchTerm: string) => void;
  onSearchChange?: () => void;
  onClearSearch?: () => void;
}

const DebtsTable = (params: DebtsTableProps) => {
  const { paginatedDebts, onNext, onPrevious, onRefresh, onSearch, onSearchChange, onClearSearch } = params;
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  const [debtsCache, setDebtsCache] = useState<Map<string, Debt>>(new Map());
  const selectAllCheckboxRef = useRef<HTMLButtonElement>(null);
  const [isOperationLoading, setIsOperationLoading] = useState(false);
  
  // Result dialog state
  const [dialogState, setDialogState] = useState<{
    isOpen: boolean;
    result: DebtOperationResult | null;
    operation: 'pause' | 'resume' | 'withdraw' | null;
  }>({
    isOpen: false,
    result: null,
    operation: null,
  });

  // Confirmation dialog state
  const [confirmationState, setConfirmationState] = useState<{
    isOpen: boolean;
    operation: 'pause' | 'resume' | 'withdraw' | null;
    selectedDebts: Debt[];
  }>({
    isOpen: false,
    operation: null,
    selectedDebts: [],
  });

  // Debt details dialog state
  const [debtDetailsState, setDebtDetailsState] = useState<{
    isOpen: boolean;
    debt: Debt | null;
  }>({
    isOpen: false,
    debt: null,
  });

  // Update debt cache when new page data is loaded
  useEffect(() => {
    if (paginatedDebts.data) {
      setDebtsCache(prevCache => {
        const newCache = new Map(prevCache);
        paginatedDebts.data.forEach(debt => {
          newCache.set(debt.id, debt);
        });
        return newCache;
      });
    }
  }, [paginatedDebts.data]);

  // Clear cache on refresh to ensure fresh data
  const handleRefreshWithCacheClear = () => {
    setDebtsCache(new Map());
    onRefresh();
  };
  
  const handleShowResult = (result: DebtOperationResult, operation: 'pause' | 'resume' | 'withdraw') => {
    setDialogState({
      isOpen: true,
      result,
      operation,
    });
    setIsOperationLoading(false);
  };

  const handleCloseDialog = () => {
    setDialogState({
      isOpen: false,
      result: null,
      operation: null,
    });
  };

  const handleShowConfirmation = (operation: 'pause' | 'resume' | 'withdraw', selectedDebts: Debt[]) => {
    setConfirmationState({
      isOpen: true,
      operation,
      selectedDebts,
    });
  };

  const handleCloseConfirmation = () => {
    setConfirmationState({
      isOpen: false,
      operation: null,
      selectedDebts: [],
    });
  };

  const handleShowDebtDetails = (debtId: string) => {
    const debt = debtsCache.get(debtId);
    if (debt) {
      setDebtDetailsState({
        isOpen: true,
        debt,
      });
    }
  };

  const handleCloseDebtDetails = () => {
    setDebtDetailsState({
      isOpen: false,
      debt: null,
    });
  };

  // Get all selected debts from cache
  const getSelectedDebtsFromCache = (selectedIds: string[]): Debt[] => {
    return selectedIds
      .map(id => debtsCache.get(id))
      .filter((debt): debt is Debt => debt !== undefined);
  };

  const { 
    handleSelectCase, 
    handleSelectAll, 
    handlePauseClick, 
    handleResumeClick, 
    handleWithdrawClick,
    handlePause, 
    handleResume, 
    handleWithdraw 
  } = createHandlers(
    setSelectedCases,
    handleRefreshWithCacheClear,
    handleShowResult,
    (operation) => {
      // Use cached debts instead of current page debts
      const selectedDebts = getSelectedDebtsFromCache(selectedCases);
      handleShowConfirmation(operation, selectedDebts);
    },
    paginatedDebts.data
  );

  const handleConfirmOperation = async () => {
    if (!confirmationState.operation) return;
    
    setIsOperationLoading(true);
    handleCloseConfirmation();
    
    const selectedIds = confirmationState.selectedDebts.map(debt => debt.id);
    
    switch (confirmationState.operation) {
      case 'pause':
        await handlePause(selectedIds);
        break;
      case 'resume':
        await handleResume(selectedIds);
        break;
      case 'withdraw':
        await handleWithdraw(selectedIds);
        break;
    }
  };

  const debtsList = transformDebtsToListItems(paginatedDebts);
  
  // Calculate select all checkbox state
  const currentPageIds = debtsList.map(debt => debt.id);
  const selectedPageIds = currentPageIds.filter(id => selectedCases.includes(id));
  const isAllSelected = currentPageIds.length > 0 && selectedPageIds.length === currentPageIds.length;
  const isIndeterminate = selectedPageIds.length > 0 && selectedPageIds.length < currentPageIds.length;

  // Handle indeterminate state with useEffect
  useEffect(() => {
    if (selectAllCheckboxRef.current) {
      const checkboxElement = selectAllCheckboxRef.current.querySelector('input[type="checkbox"]') as HTMLInputElement;
      if (checkboxElement) {
        checkboxElement.indeterminate = isIndeterminate;
      }
    }
  }, [isIndeterminate]);

  const handleSelectAllChange = (checked: boolean) => {
    handleSelectAll(currentPageIds, checked);
  };

  return (
    <div>
      <DebtControls 
        selectedCases={selectedCases}
        onPause={() => handlePauseClick(selectedCases)}
        onResume={() => handleResumeClick(selectedCases)}
        onWithdraw={() => handleWithdrawClick(selectedCases)}
        onSearch={onSearch}
        onSearchChange={onSearchChange}
        onClearSearch={onClearSearch}
      />
      <div className="border rounded-md">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox 
                    checked={isAllSelected}
                    onCheckedChange={handleSelectAllChange}
                    ref={selectAllCheckboxRef}
                  />
                </TableHead>
                <TableHead className="w-32 max-w-[128px]">Account Number</TableHead>
                <TableHead className="w-32 max-w-[128px]">Customer Name</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead>Last Updated</TableHead>
                {/* <TableHead className="text-right">Actions</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {debtsList.length > 0 ? (
                debtsList.map((caseItem) => (
                  <TableRow 
                    key={caseItem.id} 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleShowDebtDetails(caseItem.id)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox 
                        checked={selectedCases.includes(caseItem.id)}
                        onCheckedChange={(checked) => handleSelectCase(caseItem.id, !!checked)}
                      />
                    </TableCell>
                    <TableCell>{truncateText(caseItem.accountNumber)}</TableCell>
                    <TableCell>{truncateText(caseItem.customerName)}</TableCell>
                    <TableCell>${caseItem.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <CaseStatusBadge status={caseItem.status} />
                    </TableCell>
                    <TableCell>{caseItem.dateAdded}</TableCell>
                    <TableCell>{caseItem.lastUpdated}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No cases found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          {/* Mobile Select All */}
          <div className="flex items-center justify-between p-4 border-b bg-muted/50">
            <div className="flex items-center gap-2">
              <Checkbox 
                checked={isAllSelected}
                onCheckedChange={handleSelectAllChange}
                ref={selectAllCheckboxRef}
              />
              <span className="text-sm font-medium">Select All</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {selectedCases.length} selected
            </span>
          </div>

          {/* Mobile Debt Cards */}
          <div className="divide-y">
            {debtsList.length > 0 ? (
              debtsList.map((caseItem) => (
                <div 
                  key={caseItem.id} 
                  className="p-4 space-y-3 cursor-pointer hover:bg-muted/50"
                  onClick={() => handleShowDebtDetails(caseItem.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div onClick={(e) => e.stopPropagation()}>
                        <Checkbox 
                          checked={selectedCases.includes(caseItem.id)}
                          onCheckedChange={(checked) => handleSelectCase(caseItem.id, !!checked)}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-muted-foreground">Account Number</div>
                        <div className="font-semibold">{caseItem.accountNumber}</div>
                      </div>
                    </div>
                    <CaseStatusBadge status={caseItem.status} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Customer Name</div>
                      <div className="font-medium">{truncateText(caseItem.customerName)}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Amount</div>
                      <div className="font-medium">${caseItem.amount.toFixed(2)}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Date Added</div>
                      <div className="text-sm">{caseItem.dateAdded}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Last Updated</div>
                      <div className="text-sm">{caseItem.lastUpdated}</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                No cases found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>

      <PaginationControls 
        total_count={paginatedDebts.total_count}
        prev_cursor={paginatedDebts.prev_cursor}
        next_cursor={paginatedDebts.next_cursor}
        onNext={onNext}
        onPrevious={onPrevious}
      />

      <ConfirmationDialog
        isOpen={confirmationState.isOpen}
        onClose={handleCloseConfirmation}
        onConfirm={handleConfirmOperation}
        operation={confirmationState.operation}
        selectedDebts={confirmationState.selectedDebts}
        isLoading={isOperationLoading}
      />

      <ResultDialog
        isOpen={dialogState.isOpen}
        onClose={handleCloseDialog}
        result={dialogState.result}
        operation={dialogState.operation}
      />

      <DebtDetailsDialog
        isOpen={debtDetailsState.isOpen}
        onClose={handleCloseDebtDetails}
        debt={debtDetailsState.debt}
      />
    </div>
  );
};

export default DebtsTable;
