import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes';

// These styles apply to every route in the application
import "@/assets/styles/globals.css";
import { APP_DESCRIPTION, APP_NAME, APP_BASE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_NAME}`,
    default: APP_NAME,
  },
  description: APP_DESCRIPTION,
  metadataBase: new URL(APP_BASE_URL),
  icons: {
    icon: '/images/favicon.ico',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

            {children}

        </ThemeProvider>
      </body>
    </html>
  )
}
