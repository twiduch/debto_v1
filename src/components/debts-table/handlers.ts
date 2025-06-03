import { Dispatch, SetStateAction } from "react";
import { pauseDebtsAction, resumeDebtsAction } from "@/app/dashboard/actions";
import { devLog } from "@/lib/utils";

export const createHandlers = (
  setSelectedCases: Dispatch<SetStateAction<string[]>>,
  onRefresh: () => void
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
      const result = await pauseDebtsAction(debtIds);
      devLog("pause result", result);
      
      if (result.success) {
        console.log(result.message);
        // Clear selected cases and refresh data
        setSelectedCases([]);
        onRefresh();
        
        // Log detailed results
        if (result.successIds.length > 0) {
          devLog('Successfully paused debts:', result.successIds);
        }
        if (result.errorIds.length > 0) {
          devLog('Failed to pause debts:', result.errorIds);
          result.errors.forEach(error => {
            devLog(`Error for debt ${error.id}:`, error.message);
          });
        }
      } else {
        result.errors.forEach(error => {
          devLog(`Error for debt ${error.id}:`, error.message);
        });
        // Optionally show error message to user
      }
    } catch (error) {
      devLog("pause error", error);
      console.error('Failed to pause debts:', error);
      // Optionally show error message to user
    }
  };

  const handleResume = async (debtIds: string[]) => {
    try {
      const result = await resumeDebtsAction(debtIds);
      devLog("resume result", result);
      
      if (result.success) {
        console.log(result.message);
        // Clear selected cases and refresh data
        setSelectedCases([]);
        onRefresh();
        
        // Log detailed results
        if (result.successIds.length > 0) {
          devLog('Successfully resumed debts:', result.successIds);
        }
        if (result.errorIds.length > 0) {
          devLog('Failed to resume debts:', result.errorIds);
          result.errors.forEach(error => {
            devLog(`Error for debt ${error.id}:`, error.message);
          });
        }
      } else {
        result.errors.forEach(error => {
          devLog(`Error for debt ${error.id}:`, error.message);
        });
        // Optionally show error message to user
      }
    } catch (error) {
      devLog("Failed to resume debts", error);
      // Optionally show error message to user
    }
  };

  return {
    handleSelectCase,
    handlePause,
    handleResume,
  };
}; 