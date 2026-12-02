import type { Metadata } from "next";
import { ContactFormShowcase } from "@/components/site-assets/contactforms";
import {
  DEFAULT_OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell mxnan about your product, timeline, and goals. Send a short brief and get a reply within 48 hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    title: `Contact | ${SITE_NAME}`,
    description:
      "Tell mxnan about your product, timeline, and goals. Send a short brief and get a reply within 48 hours.",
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
    description:
      "Tell mxnan about your product, timeline, and goals. Send a short brief and get a reply within 48 hours.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen px-4 pt-28 pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Let’s talk about your project
          </h1>
          <p className="mt-4 text-muted-foreground">
            Send a short brief, a link to examples, or just a hello. Pick the
            form that fits — I&apos;ll reply with timing and next steps within 48
            hours.
          </p>
        </header>

        <div className="mt-16">
          <ContactFormShowcase />
        </div>
      </div>
    </main>
  );
}
