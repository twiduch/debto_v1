import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import DebtControls from "./debt-controls";
import CaseStatusBadge, { CaseStatus } from "./case-status-badge";
import { Debt, PaginatedDebts } from "@/types/debt";
import { Customer } from "@/types/customer";

const DebtsTable = ({ paginatedDebts }: { paginatedDebts: PaginatedDebts }) => {
  // const [selectedCases, setSelectedCases] = useState<string[]>([]);
  // const [searchQuery, setSearchQuery] = useState("");
  // const itemsPerPage = 10;
  

  // Use real debts data if available
  const debtsList = paginatedDebts && paginatedDebts.data.length > 0 ? paginatedDebts.data.map(debt => {
    const customerName = typeof debt.customer === 'string' 
      ? debt.customer 
      : `${debt.customer.first_name} ${debt.customer.last_name}`;

    const customerId = typeof debt.customer === 'string'
      ? debt.customer
      : debt.customer.id;

    return {
      id: debt.account_number,
      customerName: customerName,
      customerId: customerId,
      amount: debt.summary.amount_total / 100, // Assuming amount is in cents
      status: debt.status.value as CaseStatus,
      dateAdded: new Date(debt.created_at).toISOString().split('T')[0],
      lastUpdated: new Date(debt.updated_at).toISOString().split('T')[0]
    };
  }) : [];

  return (
    <div>
      <DebtControls />

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox 


                />
              </TableHead>
              <TableHead>Account Number</TableHead>
              <TableHead>Customer Name</TableHead>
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
                    <Checkbox />
                  </TableCell>
                  <TableCell>{caseItem.id}</TableCell>
                  <TableCell>{caseItem.customerName}</TableCell>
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

      {/* Pagination controls */}
      {/* {clientTotalPages > 1 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                {currentPage === 1 ? (
                  <PaginationPrevious 
                    className="pointer-events-none opacity-50"
                  />
                ) : (
                  <PaginationPrevious 
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  />
                )}
              </PaginationItem>
              
              {getPageNumbers().map((page, index) => (
                <PaginationItem key={index}>
                  {page === -1 || page === -2 ? (
                    <div className="flex h-9 w-9 items-center justify-center">
                      <span className="text-gray-500">...</span>
                    </div>
                  ) : (
                    <PaginationLink
                      isActive={page === currentPage}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              
              <PaginationItem>
                {currentPage === clientTotalPages ? (
                  <PaginationNext
                    className="pointer-events-none opacity-50"
                  />
                ) : (
                  <PaginationNext 
                    onClick={() => handlePageChange(Math.min(clientTotalPages, currentPage + 1))}
                  />
                )}
              </PaginationItem>
            </PaginationContent>
          </Pagination> */}
          
          {/* <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
            <div>
              Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount} cases
            </div>
            {selectedCases.length > 0 && (
              <div>{selectedCases.length} case(s) selected</div>
            )}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default DebtsTable;
