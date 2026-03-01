import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "ScamShield Jobs",
  description: "AI-powered job scam detector that analyzes remote listings in real-time, verifies company legitimacy, and crowdsources payment proof validation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className={`${spaceGrotesk.className} bg-slate-50 text-slate-900 antialiased`}>
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white shadow-lg shadow-[#7C3AED]/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
                  ScamShield<span className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">Jobs</span>
                </Link>
              </div>

              <div className="hidden md:flex md:items-center md:gap-8">
                <Link href="/" className="text-sm font-bold text-slate-600 hover:text-[#7C3AED] transition-colors">
                  Home
                </Link>
                <Link href="/dashboard" className="text-sm font-bold text-slate-600 hover:text-[#7C3AED] transition-colors">
                  Dashboard
                </Link>
              </div>

              <div className="hidden md:flex md:items-center md:gap-4">
                <Link 
                  href="/auth" 
                  className="text-sm font-bold text-slate-600 hover:text-[#7C3AED] transition-colors px-4 py-2"
                >
                  Log in
                </Link>
                <Link 
                  href="/auth" 
                  className="rounded-full bg-[#7C3AED] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#7C3AED]/30 hover:bg-[#6d28d9] hover:shadow-xl hover:shadow-[#7C3AED]/40 transition-all duration-200"
                >
                  Get Started
                </Link>
              </div>

              <div className="md:hidden">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-[#7C3AED] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="block group-open:hidden">
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <line x1="3" y1="12" x2="21" y2="12"></line>
                      <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="hidden group-open:block">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </summary>
                  <div className="absolute left-0 right-0 top-16 border-b border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5">
                    <div className="flex flex-col gap-1">
                      <Link href="/" className="rounded-lg px-4 py-3 text-base font-bold text-slate-600 hover:bg-slate-50 hover:text-[#7C3AED] transition-colors">
                        Home
                      </Link>
                      <Link href="/dashboard" className="rounded-lg px-4 py-3 text-base font-bold text-slate-600 hover:bg-slate-50 hover:text-[#7C3AED] transition-colors">
                        Dashboard
                      </Link>
                      <div className="my-2 h-px bg-slate-100"></div>
                      <Link href="/auth" className="rounded-lg px-4 py-3 text-base font-bold text-slate-600 hover:bg-slate-50 hover:text-[#7C3AED] transition-colors">
                        Log in
                      </Link>
                      <Link 
                        href="/auth" 
                        className="mt-2 rounded-xl bg-[#7C3AED] px-4 py-3 text-center text-base font-bold text-white shadow-lg shadow-[#7C3AED]/25 hover:bg-[#6d28d9] transition-colors"
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}