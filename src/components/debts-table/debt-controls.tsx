import { FileX, Pause, Play, X } from "lucide-react";
import { Button } from "../ui/button";
import { useState, useEffect, useCallback } from "react";
import { searchAccountNumberAction } from "@/app/dashboard/actions";
import { PaginatedDebts } from "@/types/debt";

interface DebtControlsProps {
  selectedCases: string[];
  onPause: () => void;
  onResume: () => void;
  onWithdraw: () => void;
  onSearch?: (results: PaginatedDebts, searchTerm: string) => void;
  onSearchChange?: () => void;
  onClearSearch?: () => void;
}

const DebtControls = (params: DebtControlsProps) => {
  const { selectedCases, onPause, onResume, onWithdraw, onSearch, onSearchChange, onClearSearch } = params;
  const [searchValue, setSearchValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const debouncedSearch = useCallback(async (accountNumber: string) => {
    if (!accountNumber.trim()) {
      onClearSearch?.();
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchAccountNumberAction(accountNumber.trim());
      onSearch?.(results, accountNumber.trim());
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  }, [onSearch, onClearSearch]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      debouncedSearch(searchValue);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [searchValue, debouncedSearch]);

  const handleClearSearch = () => {
    setSearchValue("");
    onClearSearch?.();
  };

  return ( 
    <div className="pb-4 space-y-4 md:space-y-0">
      {/* Mobile Layout - Stacked */}
      <div className="flex flex-col gap-4 md:hidden">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search account number..."
            className="w-full px-4 py-2 border rounded-md pr-16"
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              onSearchChange?.();
            }}
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {isSearching && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            )}
            {searchValue && (
              <button
                onClick={handleClearSearch}
                className="p-1 rounded hover:bg-gray-100"
                title="Clear search"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
        
        {/* Action Buttons - Full width on mobile */}
        <div className="grid grid-cols-1 gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onResume}
            disabled={selectedCases.length === 0}
            className="w-full"
          >
            <Play className="h-4 w-4 mr-2" /> Resume ({selectedCases.length})
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onPause}
            disabled={selectedCases.length === 0}
            className="w-full"
          >
            <Pause className="h-4 w-4 mr-2" /> Pause ({selectedCases.length})
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onWithdraw}
            disabled={selectedCases.length === 0}
            className="w-full"
          >
            <FileX className="h-4 w-4 mr-2" /> Close ({selectedCases.length})
          </Button>
        </div>
      </div>

      {/* Desktop Layout - Horizontal */}
      <div className="hidden md:flex items-center justify-between">
        <div className="relative">
          <input
            type="text"
            placeholder="Search account number..."
            className="px-4 py-2 border rounded-md pr-16"
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              onSearchChange?.();
            }}
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {isSearching && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            )}
            {searchValue && (
              <button
                onClick={handleClearSearch}
                className="p-1 rounded hover:bg-gray-100"
                title="Clear search"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onResume}
            disabled={selectedCases.length === 0}
          >
            <Play className="h-4 w-4 mr-1" /> Resume ({selectedCases.length})
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onPause}
            disabled={selectedCases.length === 0}
          >
            <Pause className="h-4 w-4 mr-1" /> Pause ({selectedCases.length})
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onWithdraw}
            disabled={selectedCases.length === 0}
          >
            <FileX className="h-4 w-4 mr-1" /> Close ({selectedCases.length})
          </Button>
        </div>
      </div>
    </div>
  );
};
 
export default DebtControls;
