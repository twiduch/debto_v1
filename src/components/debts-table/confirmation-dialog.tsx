'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Debt } from "@/types/debt";
import CaseStatusBadge, { CaseStatus } from "./case-status-badge";
import { truncateText } from "./transformers";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  operation: 'pause' | 'resume' | 'withdraw' | null;
  selectedDebts: Debt[];
  isLoading?: boolean;
}

const ConfirmationDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  operation, 
  selectedDebts,
  isLoading = false 
}: ConfirmationDialogProps) => {
  if (!operation) {
    return null;
  }

  const getOperationText = () => {
    switch (operation) {
      case 'pause': return 'Pause';
      case 'resume': return 'Resume';
      case 'withdraw': return 'Close';
      default: return 'Update';
    }
  };

  const getOperationDescription = () => {
    const operationText = getOperationText().toLowerCase();
    const count = selectedDebts.length;
    return `Are you sure you want to ${operationText} ${count} debt${count > 1 ? 's' : ''}? This action cannot be undone.`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>{getOperationText()} Debts Confirmation</DialogTitle>
          <DialogDescription>
            {getOperationDescription()}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto">
          {/* Desktop Table View */}
          <div className="hidden md:block border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-48">Debt ID</TableHead>
                  <TableHead className="w-32">Account Number</TableHead>
                  <TableHead className="w-48">Customer Name</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedDebts.map((debt) => {
                  const customerName = typeof debt.customer === 'string' 
                    ? 'Unknown Customer' 
                    : `${debt.customer.first_name || ''} ${debt.customer.last_name || ''}`.trim() || 'Unknown Customer';
                  
                  return (
                    <TableRow key={debt.id}>
                      <TableCell className="font-mono text-xs">
                        {truncateText(debt.id, 30)}
                      </TableCell>
                      <TableCell>{truncateText(debt.account_number)}</TableCell>
                      <TableCell>{truncateText(customerName)}</TableCell>
                      <TableCell>
                        <CaseStatusBadge status={debt.status.value as CaseStatus} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            {selectedDebts.map((debt) => {
              const customerName = typeof debt.customer === 'string' 
                ? 'Unknown Customer' 
                : `${debt.customer.first_name || ''} ${debt.customer.last_name || ''}`.trim() || 'Unknown Customer';
              
              return (
                <div key={debt.id} className="border rounded-lg p-4 space-y-2 bg-card">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-muted-foreground">Account Number</div>
                      <div className="font-medium">{debt.account_number}</div>
                    </div>
                    <CaseStatusBadge status={debt.status.value as CaseStatus} />
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Customer Name</div>
                    <div className="font-medium">{customerName}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Debt ID</div>
                    <div className="font-mono text-xs text-muted-foreground break-all">
                      {debt.id}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <DialogFooter className="gap-2 flex-col sm:flex-row">
          <Button variant="outline" onClick={onClose} disabled={isLoading} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button 
            onClick={onConfirm} 
            disabled={isLoading}
            variant={operation === 'withdraw' ? 'destructive' : 'default'}
            className="w-full sm:w-auto"
          >
            {isLoading ? 'Processing...' : `${getOperationText()} ${selectedDebts.length} Debt${selectedDebts.length > 1 ? 's' : ''}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmationDialog; 