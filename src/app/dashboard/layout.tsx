// import Header from '@web/components/shared/header';

import Footer from "@/components/footer";
import Header from "@/components/header";
import InactivityTimeoutWithWarning from "@/components/auth/inactivity-timeout-with-warning";
import { isAuthenticated } from "@/lib/user";
// import Footer from '@web/components/footer';
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userAuthenticated = await isAuthenticated();

  return (
    <div className="flex h-screen flex-col">
      {/* Only add inactivity timeout for authenticated users */}
      {userAuthenticated && <InactivityTimeoutWithWarning />}
      <Header userAuthenticated={userAuthenticated} />
      <main className="flex-1 wrapper">
        { children }
      </main>
      <Footer />
    </div>
  );
}
