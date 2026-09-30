"use client";

import { AuthProvider } from "@/lib/auth/context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Header />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </AuthProvider>
  );
}
