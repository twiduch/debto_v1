// import Header from '@web/components/shared/header';

import Footer from "@/components/footer";
import Header from "@/components/header";
import { auth0 } from "@/lib/auth0";


// import Footer from '@web/components/footer';
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth0.getSession()
  const loggedIn = session?.user ? true : false

  return (
    <div className="flex h-screen flex-col">
      <Header loggedIn={loggedIn} />
      <main className="flex-1 wrapper">
        { children }
      </main>
      <Footer />
    </div>
  );
}
