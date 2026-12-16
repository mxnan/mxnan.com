import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactDialog } from "@/components/nav/contact-dialog";
import { PortfolioReveal } from "@/components/home/portfolio-reveal";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const LATEST_POST_COUNT = 3;

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function Home() {
  const posts = getAllPosts().slice(0, LATEST_POST_COUNT);

  return (
    <div className="pb-8 sm:pb-12">
      <PortfolioReveal>
        <section
          aria-labelledby="intro-heading"
          className="flex min-h-[calc(100svh-17rem)] flex-col justify-center px-4 py-12 lg:px-6"
        >
          <div className="mx-auto w-full max-w-3xl">
            <h1
              id="intro-heading"
              className="max-w-[15ch] text-balance text-[clamp(2.75rem,6.5vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-foreground"
            >
              I design and build web products that people actually use
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Freelance product design and front-end for early-stage teams —
              clear decisions, fast turnarounds. Tell me about your project and
              I’ll reply within 48 hours.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ContactDialog>
                <Button
                  size="lg"
                  className="h-11 rounded-full px-5 text-sm font-medium transition-[transform,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-primary/90"
                >
                  Contact me
                </Button>
              </ContactDialog>

              <a
                href="#articles"
                className="group inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground outline-none transition-[transform,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
              >
                Read the articles
                <ArrowDown
                  size={16}
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--ease-out)] motion-safe:group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </section>
      </PortfolioReveal>

      <section
        id="articles"
        aria-labelledby="articles-heading"
        className="scroll-mt-24 px-4 pt-10 pb-16 md:pt-14 lg:px-6"
      >
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex items-center justify-between gap-6">
            <h2
              id="articles-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
            >
              Articles
            </h2>

            <Link
              href="/blogs"
              className="group inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground outline-none transition-[transform,color,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
            >
              All articles
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--ease-out)] motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {posts.length > 0 ? (
            <ol className="mt-7 divide-y divide-border border-y border-border">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/${post.slug}`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-3 rounded-lg py-6 outline-none transition-opacity duration-[var(--duration-fast)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background active:opacity-70 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-x-8"
                  >
                    <time
                      dateTime={post.date}
                      className="col-start-1 row-start-1 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase sm:pt-1.5"
                    >
                      {formatDate(post.date)}
                    </time>

                    <div className="col-span-2 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                      <h3 className="text-xl leading-snug font-medium tracking-[-0.02em] text-foreground underline-offset-4 group-hover:underline sm:text-2xl">
                        {post.title}
                      </h3>
                      {post.description ? (
                        <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                          {post.description}
                        </p>
                      ) : null}
                    </div>

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="col-start-2 row-start-1 mt-0.5 justify-self-end text-muted-foreground group-hover:text-foreground motion-safe:transition-[transform,color] motion-safe:duration-200 motion-safe:ease-[var(--ease-out)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-active:translate-x-0 motion-safe:group-active:translate-y-0 sm:col-start-3 sm:mt-2"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-7 border-t border-border pt-6 text-sm text-muted-foreground">
              No articles published yet. New articles will appear here soon.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
