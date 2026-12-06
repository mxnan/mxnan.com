import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WorkGrid } from "@/components/site-assets/work-grid";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SERVICES = [
  {
    title: "Landing pages",
    body: "One page that explains the product and gets the click. Structure, design, and front-end in 1–3 weeks.",
    deliverable: "A shipped page",
  },
  {
    title: "Product interfaces",
    body: "Onboarding, dashboards, and the flows that hold a product together. Designed in the browser and built in React.",
    deliverable: "Screens your team can extend",
  },
  {
    title: "Front-end rescue",
    body: "A codebase that is slow, inconsistent, or hard to change. I clean it up, document it, and leave it readable.",
    deliverable: "A shorter list of bugs",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Scope",
    body: "A short brief or a 15-minute call. We agree on the page, the user, and the deadline.",
  },
  {
    step: "02",
    title: "Build",
    body: "Design and code in the same loop. You see a working build every week.",
  },
  {
    step: "03",
    title: "Ship",
    body: "Production front-end, a component guide, and a handoff your team can keep using.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-6 pt-28 pb-16 md:px-8 md:pt-32 md:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Manan Negi · Design &amp; front-end
            </p>

            <h1 className="mt-6 text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
              Product design and front-end for founders who need to ship.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I&apos;m Manan. One person from first sketch to deployed app —
              landing pages, product interfaces, and front-end rescues.
            </p>

            <ul className="mt-8 flex flex-col gap-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <li>Based in Delhi</li>
              <li aria-hidden="true" className="hidden sm:block">·</li>
              <li>1–3 week builds</li>
              <li aria-hidden="true" className="hidden sm:block">·</li>
              <li>Reply in 48 hours</li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6">
                <Link href="/contact">Start a project</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-6"
              >
                <Link href="/#work">See the work</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted lg:aspect-[4/5]">
            <Image
              src="/blogs/ace-casestudy/hero.webp"
              alt="Ace the Himalaya trekking website hero showing a trail below a Himalayan peak"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Selected work
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              Recent builds. The full case study is below.
            </p>
          </div>

          <div className="mt-12">
            <WorkGrid projects={PROJECTS} />
          </div>
        </div>
      </section>

      {/* Flagship case study */}
      <section id="ace" className="border-t border-border">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Case study
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              A 20-year trekking company, rebuilt for the phone.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              Ace the Himalaya had the brand and the clients. The website
              didn&apos;t carry either: inconsistent type, heavy images, and
              mobile layouts that broke. I rebuilt the system mobile-first,
              from the type scale to the booking flow.
            </p>

            <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                One type scale and one component set across the site.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                WebP imagery and responsive sizes cut page weight.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                Mobile navigation rebuilt around thumbs.
              </li>
            </ul>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Client
                </dt>
                <dd className="mt-1">Ace the Himalaya</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Sector
                </dt>
                <dd className="mt-1">Adventure travel</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Scope
                </dt>
                <dd className="mt-1">Design system, mobile-first rebuild</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Stack
                </dt>
                <dd className="mt-1">Next.js, Tailwind, Framer Motion</dd>
              </div>
            </dl>

            <Link
              href="/blogs/ace-the-himalaya-case-study"
              className="mt-8 inline-flex h-11 items-center border-b border-foreground text-sm font-medium"
            >
              Read the case study
            </Link>
          </div>

          <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted lg:order-1">
            <Image
              src="/blogs/ace-casestudy/9.webp"
              alt="Ace the Himalaya mobile screens showing the trip page, menu, and booking actions"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          </div>
        </div>
      </section>

      {/* What I do */}
      <section id="services" className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            What I do
          </h2>

          <div className="mt-12 grid border border-border md:grid-cols-3 md:divide-x md:divide-border">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="border-b border-border p-6 last:border-b-0 md:border-b-0 md:p-8"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
                <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  {service.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            How it works
          </h2>

          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {PROCESS.map((item) => (
              <li key={item.step} className="border-t border-border pt-6">
                <span className="font-mono text-xs text-muted-foreground">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Type-led moment */}
      <section className="bg-foreground text-background">
        <div className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8 md:py-36">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
            How I work
          </p>
          <blockquote className="mt-8 max-w-4xl text-[clamp(1.75rem,4.2vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.02em] text-balance">
            &ldquo;I learned to code before AI was good at it. So I can tell
            when the model is confidently wrong.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-border">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              About
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
              Manan Negi
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Delhi. Working remotely with founders and small product teams.
            </p>
          </div>

          <div>
            <div className="space-y-5 text-base leading-relaxed md:text-lg">
              <p>
                I build frontends, from the first sketch to the deployed app. I
                design the interface, write the code, and ship it.
              </p>
              <p className="text-muted-foreground">
                I learned to code before AI could write it for me. That means I
                know why a function is slow, why a layout breaks, and why a
                dependency is a liability — so I can tell whether a model&apos;s
                answer is right, almost right, or confidently wrong.
              </p>
              <p className="text-muted-foreground">
                Before this, a year in B2B sales taught me how to read a room,
                handle a hard client, and explain what I built to someone
                non-technical. I still use that more than any framework.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-8 text-sm">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Writing code since
                </dt>
                <dd className="mt-1">2016</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Education
                </dt>
                <dd className="mt-1">BCA, MCA</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Off screen
                </dt>
                <dd className="mt-1">Football, gym, Garhwal treks</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  Tools
                </dt>
                <dd className="mt-1">React, Next.js, TypeScript, Tailwind</dd>
              </div>
            </dl>

            <Link
              href="/blogs/my-resume"
              className="mt-8 inline-flex h-11 items-center border-b border-foreground text-sm font-medium"
            >
              Read the full resume
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact-cta" className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
          <h2 className="max-w-3xl text-[clamp(2rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.03em] text-balance">
            Have a landing page, a web app, or a messy frontend?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Tell me what you&apos;re building. If I can ship it, I&apos;ll say
            so. If I can&apos;t, I&apos;ll tell you that too.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="h-12 px-6">
              <Link href="/contact">Start a project</Link>
            </Button>
            <span className="text-sm text-muted-foreground">
              Reply within 48 hours.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
