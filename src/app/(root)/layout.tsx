// import Header from '@web/components/shared/header';

import Footer from "@/components/footer";
import Header from "@/components/header";

// import Footer from '@web/components/footer';
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col">
      <Header />
      <main className="flex-1 wrapper">
        { children }
      </main>
      <Footer />
    </div>
  );
}
