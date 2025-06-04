'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface DebtOperationResult {
  success: boolean;
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
  message: string;
}

interface ResultDialogProps {
  isOpen: boolean;
  onClose: () => void;
  result: DebtOperationResult | null;
  operation: 'pause' | 'resume' | 'withdraw' | null;
}

const ResultDialog = ({ isOpen, onClose, result, operation }: ResultDialogProps) => {
  if (!result || !operation) {
    return null;
  }

  const hasSuccesses = result.successIds.length > 0;
  const hasErrors = result.errorIds.length > 0;
  const isPartialSuccess = hasSuccesses && hasErrors;

  const getIcon = () => {
    if (result.success && !hasErrors) {
      return <CheckCircle className="h-6 w-6 text-green-600" />;
    }
    if (isPartialSuccess) {
      return <AlertCircle className="h-6 w-6 text-yellow-600" />;
    }
    return <XCircle className="h-6 w-6 text-red-600" />;
  };

  const getTitle = () => {
    const operationText = operation === 'pause' ? 'Pause' : operation === 'resume' ? 'Resume' : 'Close';
    
    if (result.success && !hasErrors) {
      return `${operationText} Successful`;
    }
    if (isPartialSuccess) {
      return `${operationText} Partially Successful`;
    }
    return `${operationText} Failed`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            {getIcon()}
            <DialogTitle>{getTitle()}</DialogTitle>
          </div>
          <DialogDescription className="text-left">
            {result.message}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {hasSuccesses && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Success
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {result.successIds.length} debt(s)
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                IDs: {result.successIds.join(', ')}
              </div>
            </div>
          )}

          {hasErrors && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="destructive">
                  Failed
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {result.errorIds.length} debt(s)
                </span>
              </div>
              <div className="space-y-2">
                {result.errors.map((error, index) => (
                  <div key={index} className="text-sm">
                    <div className="font-medium text-red-700">ID: {error.id}</div>
                    <div className="text-muted-foreground">{error.message}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResultDialog; 