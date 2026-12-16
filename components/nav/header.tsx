"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_NAV } from "@/config/navigation";
import { cn } from "@/lib/utils";
import ThemeToggle from "../theme-toggle";
import { ContactDialog } from "./contact-dialog";

const itemClassName =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-3.5 text-sm font-medium text-muted-foreground outline-none transition-[color,background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 lg:px-6">
      <nav
        aria-label="Main navigation"
        className="material-chrome mx-auto flex w-full max-w-xl items-center justify-between gap-2 rounded-full p-1.5 pl-3"
      >
        <Link
          href="/"
          aria-label="mxnan home"
          className="inline-flex h-11 shrink-0 items-center rounded-full px-2 text-base font-semibold tracking-[-0.03em] text-foreground outline-none transition-[color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]"
        >
          mxnan
        </Link>

        <div className="flex items-center gap-0.5">
          {HEADER_NAV.map(({ label, href, dialog, icon: Icon, ariaLabel }) => {
            if (dialog === "contact") {
              return (
                <ContactDialog key={label}>
                  <button
                    type="button"
                    aria-label={ariaLabel}
                    className={itemClassName}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                </ContactDialog>
              );
            }

            const isActive = href
              ? pathname === href || pathname.startsWith(`${href}/`)
              : false;

            return (
              <Link
                key={href}
                href={href!}
                aria-label={ariaLabel}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  itemClassName,
                  isActive && "bg-muted text-foreground",
                )}
              >
                <Icon size={16} aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
