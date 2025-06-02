import { Dispatch, SetStateAction } from "react";
import { pauseDebts, resumeDebts } from "@/services/debts";

export const createHandlers = (
  setSelectedCases: Dispatch<SetStateAction<string[]>>,
) => {
  const handleSelectCase = (caseId: string, isChecked: boolean) => {
    setSelectedCases(prev => 
      isChecked 
        ? [...prev, caseId]
        : prev.filter(id => id !== caseId)
    );
  };

  const handlePause = async (debtIds: string[]) => {
    try {
      await pauseDebts({ debtIds });
      console.log('Successfully paused debts:', debtIds);
      // Optionally refresh the data or show success message
    } catch (error) {
      console.error('Failed to pause debts:', error);
      // Optionally show error message to user
    }
  };

  const handleResume = async (debtIds: string[]) => {
    try {
      await resumeDebts({ debtIds });
      console.log('Successfully resumed debts:', debtIds);
      // Optionally refresh the data or show success message
    } catch (error) {
      console.error('Failed to resume debts:', error);
      // Optionally show error message to user
    }
  };

  return {
    handleSelectCase,
    handlePause,
    handleResume,
  };
}; 