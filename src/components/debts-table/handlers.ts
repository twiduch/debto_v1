import { Dispatch, SetStateAction } from "react";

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

  return {
    handleSelectCase,
  };
}; 