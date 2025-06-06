'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import DebtControls from "./debt-controls";
import CaseStatusBadge from "./case-status-badge";
import ResultDialog from "./result-dialog";
import { PaginatedDebts } from "@/types/debt";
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
  const selectAllCheckboxRef = useRef<HTMLButtonElement>(null);
  const [dialogState, setDialogState] = useState<{
    isOpen: boolean;
    result: DebtOperationResult | null;
    operation: 'pause' | 'resume' | 'withdraw' | null;
  }>({
    isOpen: false,
    result: null,
    operation: null,
  });
  
  const handleShowResult = (result: DebtOperationResult, operation: 'pause' | 'resume' | 'withdraw') => {
    setDialogState({
      isOpen: true,
      result,
      operation,
    });
  };

  const handleCloseDialog = () => {
    setDialogState({
      isOpen: false,
      result: null,
      operation: null,
    });
  };

  const { handleSelectCase, handleSelectAll, handlePause, handleResume, handleWithdraw } = createHandlers(
    setSelectedCases,
    onRefresh,
    handleShowResult
  );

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
        onPause={() => handlePause(selectedCases)}
        onResume={() => handleResume(selectedCases)}
        onWithdraw={() => handleWithdraw(selectedCases)}
        onSearch={onSearch}
        onSearchChange={onSearchChange}
        onClearSearch={onClearSearch}
      />
      <div className="border rounded-md">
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
                <TableRow key={caseItem.id}>
                  <TableCell>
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

      <PaginationControls 
        total_count={paginatedDebts.total_count}
        prev_cursor={paginatedDebts.prev_cursor}
        next_cursor={paginatedDebts.next_cursor}
        onNext={onNext}
        onPrevious={onPrevious}
      />

      <ResultDialog
        isOpen={dialogState.isOpen}
        onClose={handleCloseDialog}
        result={dialogState.result}
        operation={dialogState.operation}
      />
    </div>
  );
};

export default DebtsTable;
