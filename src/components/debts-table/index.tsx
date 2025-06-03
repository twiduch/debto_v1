'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import DebtControls from "./debt-controls";
import CaseStatusBadge from "./case-status-badge";
import { PaginatedDebts } from "@/types/debt";
import PaginationControls from "./pagination-controls";
import { useState } from "react";
import { createHandlers } from "./handlers";
import { transformDebtsToListItems, truncateText } from "./transformers";

interface DebtsTableProps {
  paginatedDebts: PaginatedDebts;
  onNext: () => void;
  onPrevious: () => void;
  onRefresh: () => void;
}

const DebtsTable = (params: DebtsTableProps) => {
  const { paginatedDebts, onNext, onPrevious, onRefresh } = params;
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  
  const { handleSelectCase, handlePause, handleResume } = createHandlers(
    setSelectedCases,
    onRefresh
  );

  const debtsList = transformDebtsToListItems(paginatedDebts);

  return (
    <div>
      <DebtControls 
        selectedCases={selectedCases}
        onPause={() => handlePause(selectedCases)}
        onResume={() => handleResume(selectedCases)}
      />
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox 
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
    </div>
  );
};

export default DebtsTable;
