import {
  siteConfig,
  focusAreas,
  ventures,
  portfolio,
  contact,
} from "@/lib/data";
import { LocalTime } from "./local-time";

const link =
  "underline decoration-line underline-offset-4 transition-colors hover:decoration-foreground";

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <h2 className="mb-8 flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-subtle">
      <span className="tabular-nums">{index}</span>
      <span>{children}</span>
      <span aria-hidden className="h-px flex-1 bg-border" />
    </h2>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden
      className="ml-1 inline-block text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
    >
      &#8599;
    </span>
  );
}

function Logo() {
  return (
    <svg
      role="img"
      aria-label="Curious Office"
      viewBox="0 0 760.5 779"
      className="h-10 w-auto sm:h-12"
      fill="currentColor"
    >
      <path d="M389.7,779h253.2v-195.8h-253.2c-106.2,0-193.9-87-193.9-193.3s87.6-194.1,193.9-194.1h253.2V0h-253.2C175.4,0,0,175.7,0,389.9s175.3,389.1,389.7,389.1h0Z" />
      <path d="M408,389.9c0,97.3,78.9,175.7,176.2,175.7s176.2-78.3,176.2-175.7-78.9-176.4-176.2-176.4-176.2,79.1-176.2,176.4Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-[680px] px-6 py-24 sm:py-32 md:py-40">
      {/* Header */}
      <header className="mb-24 sm:mb-32">
        <Logo />
        <h1 className="mt-8 font-serif text-2xl sm:text-3xl tracking-tight text-balance">
          {siteConfig.tagline}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted">
          We have been operating as seed-stage investor partners and builders
          since 2007. We work alongside founders from the earliest stages —
          providing capital, strategic guidance, and decades of experience
          building digital products. Founded and operated by{" "}
          <a
            href="https://www.kellysmith.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${link} text-foreground`}
          >
            Kelly Smith
          </a>
          . Based in Meridian, Idaho.
        </p>
      </header>

      {/* Focus */}
      <section className="mb-24 sm:mb-32">
        <SectionLabel index="01">Current Focus</SectionLabel>
        <ul className="space-y-2">
          {focusAreas.map((area) => (
            <li key={area} className="text-base">
              {area}
            </li>
          ))}
        </ul>
      </section>

      {/* Ventures */}
      <section className="mb-24 sm:mb-32">
        <SectionLabel index="02">Current Ventures</SectionLabel>
        <div className="space-y-6">
          {ventures.map((venture) => (
            <div key={venture.name}>
              {venture.url ? (
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <span className="text-base font-medium underline decoration-line underline-offset-4 transition-colors group-hover:decoration-foreground">
                    {venture.name}
                  </span>
                  <Arrow />
                  <span className="mt-1 block text-sm leading-relaxed text-muted transition-colors group-hover:text-foreground">
                    {venture.description}
                  </span>
                </a>
              ) : (
                <>
                  <p className="text-base font-medium">{venture.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {venture.description}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section className="mb-24 sm:mb-32">
        <SectionLabel index="03">Portfolio</SectionLabel>

        <p className="mb-4 font-serif text-lg sm:text-xl tracking-tight">
          Twenty investments. Fourteen sold.
        </p>
        <div className="divide-y divide-border">
          {portfolio.map((company) => (
            <div
              key={company.name}
              className="flex items-baseline justify-between gap-4 py-2.5"
            >
              <span className="text-sm">{company.name}</span>
              {company.acquirer ? (
                <span className="text-right font-serif text-[15px] italic text-muted">
                  <span className="sr-only">acquired by </span>
                  {company.acquirer}
                  {company.year && (
                    <span className="not-italic font-sans text-sm tabular-nums text-subtle">
                      {" "}
                      {company.year}
                    </span>
                  )}
                </span>
              ) : (
                company.note && (
                  <span className="text-right text-sm text-muted">
                    {company.note}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="mb-24 sm:mb-32">
        <SectionLabel index="04">Approach</SectionLabel>
        <p className="text-base leading-relaxed text-muted">
          Everything works better when you put builders next to builders. We
          don&apos;t make slide decks or tell founders how to run their company.
          If we can&apos;t improve the design, the code, or the product
          directly, we stay out of the way.{" "}
          <span className="font-serif text-[17px] italic text-foreground">
            The best epiphanies happen in the weeds — in the repo, in the
            prototype, in the actual work.
          </span>
        </p>
      </section>

      {/* Connect */}
      <section className="mb-24 sm:mb-32">
        <SectionLabel index="05">Connect</SectionLabel>
        <div className="space-y-2 text-base">
          <p>
            <a href={`mailto:${contact.email}`} className={link}>
              {contact.email}
            </a>
          </p>
          {contact.links.map((item) => (
            <p key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${link}`}
              >
                {item.label}
                <Arrow />
              </a>
            </p>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-xs text-subtle">
        <p>
          &copy; 2026 Curious Office<span aria-hidden> · </span>Meridian, Idaho
          <LocalTime />
        </p>
      </footer>
    </main>
  );
}
