import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/user";

export default async function Home() {
  const user = await getUser();

  return (
    <div>

    </div>
  )
};
