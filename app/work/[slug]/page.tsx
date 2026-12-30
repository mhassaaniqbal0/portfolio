import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, Shot } from "@/components/Chrome";
import { DonorSearch, PriceMatch } from "@/components/Diagrams";
import { LiveStatus } from "@/components/LiveStatus";
import { projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name} | Hassaan Iqbal`;
  const description = project.line;
  return {
    title: project.name,
    description,
    openGraph: { type: "article", siteName: "Hassaan Iqbal", url: `/work/${slug}`, title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  };
}

export default async function Work({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const other = projects[(index + 1) % projects.length];
  const Diagram = p.slug === "bloodlink" ? DonorSearch : PriceMatch;

  return (
    <>
      <Header />
      <main className="wrap pt-32 md:pt-40">
        <LiveStatus slug={p.slug} />
        <h1 className="mt-3 text-[40px] leading-[1.08] font-medium tracking-tight md:text-[56px]">{p.name}</h1>
        <p className="mt-4 max-w-[40ch] text-xl text-second">{p.line}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={p.url} className="button button-main">Open the site</a>
          <a href={p.code} className="button button-side">View code</a>
        </div>
        <p className="mt-6 max-w-[60ch] text-base text-muted">{p.tryIt}</p>

        <div className="mt-12"><Shot src={p.home} alt={p.homeAlt} url={p.url} priority /></div>

        <section className="row"><h2>The problem</h2><p className="text-lg">{p.problem}</p></section>

        <section className="row">
          <h2>How it works</h2>
          <div>
            <ol className="space-y-6">
              {p.steps.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[32px_1fr]">
                  <span className="text-muted tabular-nums">{i + 1}</span>
                  <div><h3 className="font-medium">{title}</h3><p className="mt-1 text-second">{text}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-10 max-w-md"><Diagram /></div>
          </div>
        </section>

        <section className="row">
          <h2>The hard part</h2>
          <div>
            <h3 className="text-2xl font-medium tracking-tight">{p.hard.title}</h3>
            {p.hard.body.map((text) => <p key={text} className="mt-4 text-second">{text}</p>)}
          </div>
        </section>

        <section className="row"><h2>What I’d add next</h2><p>{p.next}</p></section>
        <section className="row"><h2>Built with</h2><p>{p.stack.join(", ")}</p></section>

        <p className="mt-24 border-t border-line pt-8 text-xl">
          <span className="text-muted">Next project </span>
          <Link className="link font-medium" href={`/work/${other.slug}`}>{other.name}</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
