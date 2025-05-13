import { Button } from "@/components/ui/button";
import DebtsTable from "@/components/debts-table";

import { getUser } from "@/lib/user";
import { fetchPaginatedDebts } from "@/services/debts";
import { PaginatedDebts } from "@/types/debt";

const Dashboard = async () => {
  const user = await getUser();
  const paginatedDebts: PaginatedDebts = await fetchPaginatedDebts({
    orgId: user?.org_id || null,
    limit: 20,
    cursor: null,
    isNext: true
  });

  console.log(paginatedDebts);

  return (
    <div>
      <DebtsTable paginatedDebts={paginatedDebts} />
    </div>
  )
};

export default Dashboard;
