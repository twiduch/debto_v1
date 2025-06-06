'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Debt } from "@/types/debt";
import CaseStatusBadge, { CaseStatus } from "./case-status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface DebtDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  debt: Debt | null;
}

const DebtDetailsDialog = ({ isOpen, onClose, debt }: DebtDetailsDialogProps) => {
  if (!debt) {
    return null;
  }

  const customerName = typeof debt.customer === 'string' 
    ? 'Unknown Customer' 
    : `${debt.customer.first_name || ''} ${debt.customer.last_name || ''}`.trim() || debt.customer.full_name || 'Unknown Customer';

  const formatCurrency = (amount: number) => {
    return `${debt.currency} ${(amount / 100).toFixed(2)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] sm:max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            Debt Details
            <CaseStatusBadge status={debt.status.value as CaseStatus} />
          </DialogTitle>
          <DialogDescription>
            Complete information for debt #{debt.account_number}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Debt ID</label>
                  <div className="font-mono text-sm break-all">{debt.id}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Number</label>
                  <div className="font-semibold">{debt.account_number}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Reference Code</label>
                  <div>{debt.reference_code}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Kind</label>
                  <div className="capitalize">{debt.kind}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Currency</label>
                  <div>{debt.currency}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Start Date</label>
                  <div>{formatDate(debt.start_at)}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {typeof debt.customer === 'object' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <div className="font-semibold">{customerName}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Customer ID</label>
                    <div className="font-mono text-sm">{debt.customer.id}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Kind</label>
                    <div className="capitalize">{debt.customer.kind}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Preferred Locale</label>
                    <div>{debt.customer.preferred_locale}</div>
                  </div>
                  {debt.customer.date_of_birth && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                      <div>{formatDate(debt.customer.date_of_birth)}</div>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Customer ID</label>
                  <div className="font-mono text-sm">{debt.customer}</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Financial Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Total Amount</label>
                  <div className="text-xl font-bold">{formatCurrency(debt.summary.amount_total)}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Amount Paid</label>
                  <div className="text-xl font-semibold text-green-600">{formatCurrency(debt.summary.amount_paid)}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Amount Remaining</label>
                  <div className="text-xl font-semibold text-red-600">{formatCurrency(debt.summary.amount_remaining)}</div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <h4 className="font-medium">Breakdown</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Principal:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.principal)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Interest:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.interest)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Fees:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.fees)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Charges:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.charges)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">VAT:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.value_added_tax)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Discounts:</span>
                    <div className="font-medium text-green-600">-{formatCurrency(debt.summary.breakdown.discounts)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Refunds:</span>
                    <div className="font-medium text-green-600">-{formatCurrency(debt.summary.breakdown.refunds)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Misc:</span>
                    <div className="font-medium">{formatCurrency(debt.summary.breakdown.miscellaneous)}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Current Status</label>
                  <div className="flex items-center gap-2">
                    <CaseStatusBadge status={debt.status.value as CaseStatus} />
                    <span className="capitalize">{debt.status.value}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Updated By</label>
                  <div>{debt.status.whodunnit}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status Updated</label>
                  <div>{formatDate(debt.status.updated_at)}</div>
                </div>
                {debt.status.reason && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Reason</label>
                    <div>{debt.status.reason}</div>
                  </div>
                )}
              </div>
              {debt.status.context && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Context</label>
                  <div className="text-sm bg-muted p-2 rounded">{debt.status.context}</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tags and Metadata */}
          {(debt.tags.length > 0 || Object.keys(debt.metadata).length > 0) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {debt.tags.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Tags</label>
                    <div className="flex flex-wrap gap-2">
                      {debt.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {Object.keys(debt.metadata).length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Metadata</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      {Object.entries(debt.metadata).map(([key, value]) => (
                        <div key={key} className="flex">
                          <span className="text-muted-foreground min-w-0 flex-1">{key}:</span>
                          <span className="font-medium ml-2">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Timestamps */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Timestamps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Created</label>
                  <div>{formatDate(debt.created_at)}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Updated</label>
                  <div>{formatDate(debt.updated_at)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DebtDetailsDialog; 