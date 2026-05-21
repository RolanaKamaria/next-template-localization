"use client";
import React from "react";
import SessionProvider from "./SessionProvider";
import StoreProvider from "@/Redux/StoreProvider";
import { ThemeProvider } from "@/components/theme-provider";

interface ProvidersProps {
  children: React.ReactNode;
  session?: any;
}

export default function Providers({ children, session }: ProvidersProps) {
  return (
    <SessionProvider session={session}>
      <StoreProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </StoreProvider>
    </SessionProvider>
  );
}
