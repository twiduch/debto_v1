import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

interface PaginationControlsProps {
  total_count: number;
  prev_cursor: string | null;
  next_cursor: string | null;
  onNext: () => void;
  onPrevious: () => void;
}

const PaginationControls = (params: PaginationControlsProps) => {
  const { total_count, prev_cursor, next_cursor, onNext, onPrevious } = params;

  return ( 
    <div className="mt-4 flex justify-between items-center">
      <div className="text-sm text-muted-foreground">
        {total_count !== undefined && (
          <span>Total: {total_count} items</span>
        )}
      </div>
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={onPrevious}
          disabled={!prev_cursor || !onPrevious}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={onNext}
          disabled={!next_cursor || !onNext}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
 
export default PaginationControls;