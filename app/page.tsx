import Link from "next/link";
import { Footer, Header, Shot } from "@/components/Chrome";
import { DonorSearch, PriceMatch } from "@/components/Diagrams";
import { KeyboardHero } from "@/components/KeyboardHero";
import { LiveStatus } from "@/components/LiveStatus";
import { RouteLine, Stop } from "@/components/Route";
import { experience, me, projects, skills } from "@/lib/data";

const diagrams = { bloodlink: DonorSearch, shopsmart: PriceMatch };

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <KeyboardHero>
          <p className="text-lg text-second">Full-stack developer</p>
          <h1 className="mt-4 max-w-[13ch] text-[clamp(36px,10.6vw,44px)] leading-[1.05] font-medium tracking-tight md:text-[68px]">
            Turn ideas into digital products, not just websites
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg text-balance text-second md:text-xl">
            Focused on modern web technologies, scalable architecture, and creating experiences people love to use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="button button-main">See live projects</a>
            <a href={me.cv} download className="button button-side">Download CV</a>
          </div>
        </KeyboardHero>

        <div className="wrap">
          <div className="with-route">
            <RouteLine />

            <Stop id="work" title="Live projects">
              {projects.map((p, i) => {
                const Diagram = diagrams[p.slug];
                return (
                  <article key={p.slug} className={i ? "mt-24 md:mt-32" : "mt-12"}>
                    <div className="rise flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
                          <LiveStatus slug={p.slug} />
                        </div>
                        <p className="mt-2 max-w-[64ch] text-second">{p.line}</p>
                      </div>
                      <div className="flex gap-6 text-base">
                        <a className="link" href={p.url}>Open the site</a>
                        <Link className="link" href={`/work/${p.slug}`}>How it works</Link>
                        <a className="link" href={p.code}>Code</a>
                      </div>
                    </div>
                    <div className={`mt-8 grid items-stretch gap-4 ${i % 2 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]" : "lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]"}`}>
                      <div className={`rise ${i % 2 ? "lg:order-2" : ""}`}>
                        <Shot src={p.shot} alt={p.shotAlt} url={p.url} />
                      </div>
                      <div className="rise"><Diagram /></div>
                    </div>
                    <dl className="rise mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
                      {p.facts.map(([term, text]) => (
                        <div key={term}>
                          <dt className="font-medium">{term}</dt>
                          <dd className="mt-1 text-base text-second">{text}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-6 text-sm text-muted">{p.kind}. {p.stack.join(", ")}</p>
                  </article>
                );
              })}
              <div className="rise mt-24 border-t border-line pt-8 md:mt-32">
                <h3 className="text-xl font-medium">Also built</h3>
                <p className="mt-3 max-w-[64ch] text-second">
                  <a className="link text-text" href={`${me.github}/ProjectDashboard`}>ProjectDashboard</a>, a small React, Express and MongoDB app
                  for creating projects, filtering them by status and approving them
                </p>
              </div>
            </Stop>

            <Stop id="experience" title="Experience">
              <div className="mt-12 space-y-12">
                {experience.map((job) => (
                  <article key={job.place} className="rise grid gap-x-8 gap-y-3 md:grid-cols-[240px_1fr]">
                    <p className="text-base text-muted">{job.dates}</p>
                    <div>
                      <h3 className="text-xl font-medium">{job.role}</h3>
                      <p className="text-second">{job.place}</p>
                      <ul className="mt-4 max-w-[60ch] space-y-2 text-base text-second">
                        {job.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </Stop>

            <Stop id="skills" title="Skills and education">
              <dl className="mt-12">
                {[...skills, ["Education", "BS Computer Science, SZABIST University Islamabad, 2022 to 2026"]].map(([term, text]) => (
                  <div key={term} className="rise grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[240px_1fr]">
                    <dt className="text-base text-muted">{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </Stop>

            <Stop id="contact" title="Get in touch">
              <p className="mt-4 max-w-[52ch] text-second">I’m looking for a developer role. WhatsApp is the quickest way to reach me</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="button button-main" href={me.whatsapp}>Contact on WhatsApp</a>
                <a className="button button-side" href={me.cv} download>Download CV</a>
              </div>
              <dl className="mt-12">
                {[
                  ["Email", me.email, `mailto:${me.email}`],
                  ["LinkedIn", "hassaan-iqbal0", me.linkedin],
                  ["GitHub", "mhassaaniqbal0", me.github],
                ].map(([term, text, href]) => (
                  <div key={term} className="grid grid-cols-[72px_1fr] gap-x-4 border-t border-line py-4 md:grid-cols-[240px_1fr] md:gap-x-8">
                    <dt className="text-base text-muted">{term}</dt>
                    <dd className="text-base md:text-[17px]"><a className="link" href={href}>{text}</a></dd>
                  </div>
                ))}
              </dl>
            </Stop>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
