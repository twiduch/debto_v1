import { APP_NAME } from "@/lib/constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t text-sm">
      <div className="p-4 flex-center">
        {currentYear} &copy; {APP_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
 
export default Footer;
