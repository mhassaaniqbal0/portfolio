import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { me } from "@/lib/data";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <nav className="wrap flex h-20 items-center justify-between" aria-label="Main">
        <Link href="/" className="font-medium">{me.name}</Link>
        <div className="flex gap-6 text-[15px] md:gap-8">
          <Link href="/#work" className="link-quiet">Work</Link>
          <Link href="/#experience" className="link-quiet hidden sm:block">Experience</Link>
          <Link href="/#contact" className="link-quiet">Contact</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap mt-24 md:mt-32">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-muted">
      <span>{me.name}, Islamabad</span>
      <div className="flex gap-6">
        <a className="link-quiet" href={me.github}>GitHub</a>
        <a className="link-quiet" href={me.linkedin}>LinkedIn</a>
        <a className="link-quiet" href={`mailto:${me.email}`}>Email</a>
      </div>
      </div>
    </footer>
  );
}

export function Shot({ src, alt, url, priority }: { src: StaticImageData; alt: string; url: string; priority?: boolean }) {
  return (
    <a href={url} className="panel shot group block" aria-label={`Open ${new URL(url).host}`}>
      <span className="flex h-10 items-center border-b border-line px-4 text-[13px] text-muted transition-colors group-hover:text-text">{new URL(url).host}</span>
      <Image src={src} alt={alt} priority={priority} quality={95} sizes={priority ? "(min-width: 1184px) 1144px, 100vw" : "(min-width: 1024px) 660px, 100vw"} className="block h-auto w-full" />
    </a>
  );
}
