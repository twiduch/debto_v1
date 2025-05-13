import { FileX, Pause, Play } from "lucide-react";
import { Button } from "../ui/button";

const DebtControls = () => {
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


        >
          <Play className="h-4 w-4 mr-1" /> Resume
        </Button>
        <Button 
          variant="outline" 
          size="sm" 


        >
          <Pause className="h-4 w-4 mr-1" /> Pause
        </Button>
        <Button 
          variant="outline" 
          size="sm" 

        >
          <FileX className="h-4 w-4 mr-1" /> Close
        </Button>
      </div>
    </div>
  );
}
 
export default DebtControls;
