import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for freelance design and front-end engagements.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-28 pb-24">
      <h1 className="text-3xl font-semibold tracking-tight">Terms of service</h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-base font-medium text-foreground">This site</h2>
          <p className="mt-2">
            The writing and work shown here are mine unless stated otherwise.
            You&apos;re welcome to link to it. Don&apos;t republish it as your
            own.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">Project work</h2>
          <p className="mt-2">
            Every engagement starts with a written proposal that sets the scope,
            timeline, price, and payment schedule. Work begins once that
            proposal is agreed.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">
            Ownership and payment
          </h2>
          <p className="mt-2">
            You own the delivered design and code once the final invoice is
            paid. I may show the finished work in this portfolio unless we agree
            otherwise in writing.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">
            Changes and cancellation
          </h2>
          <p className="mt-2">
            Scope changes are quoted before they start. Either side can end an
            engagement with written notice; you pay for the work completed up to
            that point.
          </p>
        </section>
      </div>
    </div>
  );
}
