import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How mxnan handles contact form submissions and personal data.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-28 pb-24">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy policy</h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-base font-medium text-foreground">What I collect</h2>
          <p className="mt-2">
            The contact form asks for your name, email, company, timeline, and a
            description of the project. Those details are sent through EmailJS
            to my inbox and used only to reply to your enquiry.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">
            What I don&apos;t collect
          </h2>
          <p className="mt-2">
            There is no analytics, advertising, or tracking script on this site.
            The theme toggle stores your light or dark preference in your
            browser&apos;s local storage. Nothing else is saved.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">
            How long I keep it
          </h2>
          <p className="mt-2">
            Enquiry emails stay in my inbox while we discuss the project, and for
            a reasonable period afterwards in case you come back. Ask me to
            delete them and I will.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-foreground">Third parties</h2>
          <p className="mt-2">
            EmailJS processes the form submission. Your data is not sold or
            shared for marketing.
          </p>
        </section>
      </div>
    </div>
  );
}
