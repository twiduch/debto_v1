import { UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

const Header = () => {
  const logo = "/images/Ophelos_Intrum.png";
  return ( 
    <header className="w-full bg-border-b">
      <div className="wrapper flex-between">
        <Link href="/">
          <Image src={logo} alt={`${APP_NAME} logo`} width={150} height={80} priority/>
        </Link>

        <UserIcon />
      </div>
    </header>
  );
}
 
export default Header;