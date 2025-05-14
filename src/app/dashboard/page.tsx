import DebtsClient from "./debts-client";
import { fetchInitialData, fetchNextPage, fetchPrevPage } from "./actions";
import { devLog } from "@/lib/utils";

const Dashboard = async () => {
  // Get initial data
  const initialData = await fetchInitialData();
  devLog("initialData", initialData)

  return (
    <div className="container mx-auto py-6">
      <DebtsClient 
        initialData={initialData} 
        fetchNextPage={fetchNextPage}
        fetchPrevPage={fetchPrevPage}
      />
    </div>
  );
};

export default Dashboard;
