import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-16">
      <div className="max-w-2xl text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-muted-foreground">
          That page doesn&apos;t exist. Go back home, or tell me what
          you&apos;re looking for.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
          >
            Go home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center border-b border-foreground px-1 text-sm font-medium"
          >
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
}
