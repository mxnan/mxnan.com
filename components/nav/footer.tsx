import Link from "next/link";

const FOOTER_NAV = [
  { label: "Work", href: "/#work" },
  { label: "Writing", href: "/blogs" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-mono text-sm font-medium">mxnan</p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Product design and front-end for early-stage teams. Based in
              Delhi, working remotely.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-1">
            {FOOTER_NAV.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="inline-flex h-11 w-fit items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="text-sm font-medium">Available for new work</p>
            <p className="mt-2 text-sm text-muted-foreground">
              A short brief is enough. You get a reply within 48 hours.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex h-11 items-center border-b border-foreground text-sm font-medium"
            >
              Start a project
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} mxnan. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
