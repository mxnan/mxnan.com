import Link from "next/link";

import { ContactDialog } from "./contact-dialog";

const footerLinkClassName =
  "inline-flex h-11 items-center rounded-full px-2 text-sm text-muted-foreground outline-none transition-[color,opacity] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:opacity-70";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-border/70">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <p>
          © {new Date().getFullYear()} mxnan. Freelance product design &amp;
          front-end.
        </p>

        <nav aria-label="Footer" className="flex items-center gap-2">
          <ContactDialog>
            <button type="button" className={footerLinkClassName}>
              Contact
            </button>
          </ContactDialog>
          <Link href="/privacy" className={footerLinkClassName}>
            Privacy
          </Link>
          <Link href="/terms" className={footerLinkClassName}>
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
