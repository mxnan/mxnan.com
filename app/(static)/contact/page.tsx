import type { Metadata } from "next";
import { ProjectBriefForm } from "@/components/site-assets/contactforms";
import {
  DEFAULT_OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const DESCRIPTION =
  "Tell mxnan about your product, timeline, and goals. Send a short brief and get a reply within 48 hours.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    title: `Contact | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Contact | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-24 md:px-8 md:pt-36">
      <header className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          Start a project
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance md:text-5xl">
          Tell me what you&apos;re building.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          A short brief is enough. The product, the user, the deadline, and
          anything that is already in place. I reply within 48 hours with
          timing and next steps.
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <aside>
          <h2 className="text-lg font-semibold tracking-tight">
            What happens next
          </h2>
          <ol className="mt-6 space-y-5">
            <li className="border-t border-border pt-4">
              <span className="font-mono text-xs text-muted-foreground">01</span>
              <p className="mt-2 text-sm">
                I read the brief and reply with the questions that matter.
              </p>
            </li>
            <li className="border-t border-border pt-4">
              <span className="font-mono text-xs text-muted-foreground">02</span>
              <p className="mt-2 text-sm">
                We agree on scope, timeline, and price before any work starts.
              </p>
            </li>
            <li className="border-t border-border pt-4">
              <span className="font-mono text-xs text-muted-foreground">03</span>
              <p className="mt-2 text-sm">
                You get a working build every week until it ships.
              </p>
            </li>
          </ol>
        </aside>

        <ProjectBriefForm />
      </div>
    </div>
  );
}
