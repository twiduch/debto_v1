import { Button } from "@/components/ui/button";
import DebtsTable from "@/components/debts-table";
import { getDebts } from "@/services/debts";
import { getUser } from "@/lib/user";
import { User } from "@/types/auth";

const Dashboard = async () => {
  const user = await getUser();
  const debts = await getDebts(user?.org_id);

  console.log(debts);

  return (
    <div>
      <DebtsTable debts={debts} />
    </div>
  )
};

export default Dashboard;
