import { UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

const Header = ({ userAuthenticated = false }: { userAuthenticated: boolean }) => {
  const logo = "/images/Ophelos_Intrum.png";
  return ( 
    <header className="w-full border-b">
      <div className="wrapper flex-between">
        <div className="flex-start">
          <Link href="/">
            <Image src={logo} alt={`${APP_NAME} logo`} width={120} height={80} priority/>
          </Link>
        </div>
        <div className="space-x-2">
          <Button asChild>
            {userAuthenticated ? (
              <a className="flex items-center gap-2" href="/auth/logout">
                <UserIcon /> Sign out
              </a>
            ) : (
              <a href="/auth/login">
                <UserIcon /> Sign in
              </a>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
 
export default Header;