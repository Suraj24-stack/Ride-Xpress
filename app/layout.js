import './globals.css'
import { Inter } from 'next/font/google'
import { AppProvider } from '../app/context/AppContext'
import ErrorBoundary from '../components/common/ErrorBoundary'
import Navbar from '../components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'RideXpress - Premium Ride Service',
  description: 'Book rides, manage drivers, and track your journeys with RideXpress',
  keywords: 'ride booking, taxi, transportation, ride sharing',
  authors: [{ name: 'RideXpress Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3b82f6',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
         <script src="https://cdn.tailwindcss.com"></script>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      </head>
      <body className={inter.className}>
        <ErrorBoundary>
          <AppProvider>
            <div id="root" className="min-h-screen bg-gray-50">
              <Navbar />
              <div className="pt-0">
                {children}
              </div>
            </div>
          </AppProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}