import { FileX, Pause, Play } from "lucide-react";
import { Button } from "../ui/button";

interface DebtControlsProps {
  selectedCases: string[];
  onPause: () => void;
  onResume: () => void;
  onWithdraw: () => void;
}

const DebtControls = (params: DebtControlsProps) => {
  const { selectedCases, onPause, onResume, onWithdraw } = params;

  return ( 
    <div className="flex items-center justify-between pb-4">
      <div>
        <input
          type="text"
          placeholder="Search cases..."
          className="px-4 py-2 border rounded-md"

        />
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
  );
};
 
export default DebtControls;
