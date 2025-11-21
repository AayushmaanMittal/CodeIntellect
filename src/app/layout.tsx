import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from 'sonner';

// Custom fonts configuration
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title:"CodeIntellect",
  description: "RAG-Based Vulnerability Analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#0a0a0a] text-white flex flex-col`}
        >
          {/* Main content wrapper with Convex client provider */}
          <ConvexClientProvider>
            <div>
              {children}
            </div>
          </ConvexClientProvider>

          {/* Toast notifications */}
          <Toaster
            position="top-center"
            toastOptions={{
              className:
                "bg-[#0a0a0a]/80 text-white border border-white/20 backdrop-blur-sm shadow-lg shadow-black/40 rounded-xl",
              style: {
                fontSize: "0.875rem",
                fontWeight: 300,
                padding: "12px 16px",
              },
            }}
          />

          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
