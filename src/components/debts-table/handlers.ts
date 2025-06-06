import { Dispatch, SetStateAction } from "react";
import { pauseDebtsAction, resumeDebtsAction, withdrawDebtsAction } from "@/app/dashboard/actions";
import { devLog } from "@/lib/utils";
import { Debt } from "@/types/debt";

interface DebtOperationResult {
  success: boolean;
  successIds: string[];
  errorIds: string[];
  errors: { id: string; message: string }[];
  message: string;
}

export const createHandlers = (
  setSelectedCases: Dispatch<SetStateAction<string[]>>,
  onRefresh: () => void,
  onShowResult: (result: DebtOperationResult, operation: 'pause' | 'resume' | 'withdraw') => void,
  onShowConfirmation: (operation: 'pause' | 'resume' | 'withdraw', selectedDebts: Debt[]) => void,
  allDebts: Debt[]
) => {
  const handleSelectCase = (caseId: string, isChecked: boolean) => {
    setSelectedCases(prev => 
      isChecked 
        ? [...prev, caseId]
        : prev.filter(id => id !== caseId)
    );
  };

  const handleSelectAll = (allPageIds: string[], isChecked: boolean) => {
    setSelectedCases(prev => {
      if (isChecked) {
        // Add all page IDs that aren't already selected
        const newIds = allPageIds.filter(id => !prev.includes(id));
        return [...prev, ...newIds];
      } else {
        // Remove all page IDs from selection
        return prev.filter(id => !allPageIds.includes(id));
      }
    });
  };

  const getSelectedDebts = (selectedIds: string[]): Debt[] => {
    return allDebts.filter(debt => selectedIds.includes(debt.id));
  };

  const handlePauseClick = (selectedIds: string[]) => {
    const selectedDebts = getSelectedDebts(selectedIds);
    onShowConfirmation('pause', selectedDebts);
  };

  const handleResumeClick = (selectedIds: string[]) => {
    const selectedDebts = getSelectedDebts(selectedIds);
    onShowConfirmation('resume', selectedDebts);
  };

  const handleWithdrawClick = (selectedIds: string[]) => {
    const selectedDebts = getSelectedDebts(selectedIds);
    onShowConfirmation('withdraw', selectedDebts);
  };

  const handlePause = async (debtIds: string[]) => {
    try {
      const result = await pauseDebtsAction(debtIds);
      onShowResult(result, 'pause');
      
      if (result.success) {
        setSelectedCases([]);
        onRefresh();
      } else {
        result.errors.forEach((error: { id: string; message: string }) => {
          devLog(`Error for debt ${error.id}:`, error.message);
        });
      }
    } catch (error) {
      devLog("pause error", error);
      console.error('Failed to pause debts:', error);
      // Show error in dialog
      onShowResult({
        success: false,
        successIds: [],
        errorIds: debtIds,
        errors: [{ id: 'all', message: error instanceof Error ? error.message : 'Unknown error occurred' }],
        message: 'Failed to pause debts'
      }, 'pause');
    }
  };

  const handleResume = async (debtIds: string[]) => {
    try {
      const result = await resumeDebtsAction(debtIds);
      onShowResult(result, 'resume');
      
      if (result.success) {
        setSelectedCases([]);
        onRefresh();
      } else {
        result.errors.forEach((error: { id: string; message: string }) => {
          devLog(`Error for debt ${error.id}:`, error.message);
        });
      }
    } catch (error) {
      devLog("Failed to resume debts", error);
      // Show error in dialog
      onShowResult({
        success: false,
        successIds: [],
        errorIds: debtIds,
        errors: [{ id: 'all', message: error instanceof Error ? error.message : 'Unknown error occurred' }],
        message: 'Failed to resume debts'
      }, 'resume');
    }
  };

  const handleWithdraw = async (debtIds: string[]) => {
    try {
      const result = await withdrawDebtsAction(debtIds);
      devLog("withdraw result", result);
      onShowResult(result, 'withdraw');
      
      if (result.success) {
        setSelectedCases([]);
        onRefresh();
      } else {
        result.errors.forEach((error: { id: string; message: string }) => {
          devLog(`Error for debt ${error.id}:`, error.message);
        });
      }
    } catch (error) {
      devLog("Failed to close debts", error);
      // Show error in dialog
      onShowResult({
        success: false,
        successIds: [],
        errorIds: debtIds,
        errors: [{ id: 'all', message: error instanceof Error ? error.message : 'Unknown error occurred' }],
        message: 'Failed to close debts'
      }, 'withdraw');
    }
  };

  return {
    handleSelectCase,
    handleSelectAll,
    handlePauseClick,
    handleResumeClick,
    handleWithdrawClick,
    handlePause,
    handleResume,
    handleWithdraw,
  };
}; 