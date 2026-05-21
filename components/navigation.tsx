"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

interface NavigationProps {
  items?: NavItem[];
  logo?: React.ReactNode;
  lang?: string; // Optional, will derive from pathname if not provided
}

const getNavItems = (lang: string): NavItem[] => [
  { title: lang === "ar" ? "الرئيسية" : "Home", href: "/" },
  { title: lang === "ar" ? "من نحن" : "About", href: "/about" },
  { title: lang === "ar" ? "الخدمات" : "Services", href: "/services" },
  { title: lang === "ar" ? "اتصل بنا" : "Contact", href: "/contact" },
];

export function Navigation({ items, logo, lang }: NavigationProps) {
  // const currentLang = lang || "en";
  // const navItems = items || getNavItems(currentLang);
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  // Derive lang from pathname if not provided (handles /ar/... and hidden /en)
  const currentLang = lang || (pathname.startsWith("/ar") ? "ar" : "en");
  const navItems = items || getNavItems(currentLang);

  // Helper to determine the localized href
  // If lang is 'ar', prefix with /ar. If 'en', keep as is.
  const getLocalizedHref = (href: string) => {
    if (currentLang === "ar") {
      // Handle root case specifically
      return href === "/" ? "/ar" : `/ar${href}`;
    }
    return href;
  };

  // Logic to switch language while staying on the same page
  const getSwitchHref = () => {
    if (currentLang === "ar") {
      // Remove /ar from the current path
      return pathname.replace(/^\/ar/, "") || "/";
    } else {
      // Add /ar to the current path
      return `/ar${pathname}`;
    }
  };

  const switchHref = getSwitchHref();
  const displayLang = currentLang === "ar" ? "English" : "العربية";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href={getLocalizedHref("/")} className="flex items-center gap-2">
          {logo ?? (
            <span className="text-xl font-bold tracking-tight">YourBrand</span>
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={getLocalizedHref(item.href)}
              className={cn(
                "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                item.disabled && "cursor-not-allowed opacity-50",
              )}>
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {/* Language Switcher */}
          <Link href={switchHref}>
            <Button variant="ghost" size="sm" className="gap-2">
              <Languages className="h-4 w-4" />
              <span>{displayLang}</span>
            </Button>
          </Link>

          <Button>{currentLang === "ar" ? "ابدأ الآن" : "Get Started"}</Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={getLocalizedHref(item.href)}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                  item.disabled && "cursor-not-allowed opacity-50",
                )}>
                {item.title}
              </Link>
            ))}

            {/* Mobile Language Switcher */}
            <Link href={switchHref} onClick={() => setIsOpen(false)}>
              <div className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground">
                <Languages className="h-4 w-4" />
                <span>{displayLang}</span>
              </div>
            </Link>

            <Button className="mt-2 w-full">
              {currentLang === "ar" ? "ابدأ الآن" : "Get Started"}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
