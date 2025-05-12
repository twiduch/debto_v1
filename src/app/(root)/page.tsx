import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/user";

export default async function Home() {
  const user = await getUser();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome{user ? `, ${user.name}` : ''}!</h1>
      
      <div>
        {user ? (
          <p>You are logged in as {user.email}</p>
        ) : (
          <p>Please log in to continue</p>
        )}
      </div>

      <Button className="mt-4" variant="outline" size="lg">
        {user ? 'Dashboard' : 'Login'}
      </Button>
    </div>
  )
};
