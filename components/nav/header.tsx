"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import ThemeToggle from "../theme-toggle";

const NAV = [
  { label: "Work", href: "/#work", className: "" },
  { label: "Writing", href: "/blogs", className: "hidden md:inline-flex" },
  { label: "About", href: "/#about", className: "hidden sm:inline-flex" },
  { label: "Contact", href: "/contact", className: "" },
] as const;

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="inline-flex h-11 items-center font-mono text-sm font-medium tracking-tight"
          aria-label="mxnan, home"
        >
          mxnan<span className="text-muted-foreground">.com</span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-0.5">
          {NAV.map(({ label, href, className }) => {
            const isActive = !href.includes("#") && pathname === href;
            return (
              <Link
                key={label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                  isActive && "text-foreground",
                  className,
                )}
              >
                {label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
