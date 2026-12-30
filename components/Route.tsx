// A glossy key is sticky inside a tall column, so it slides down the line as the page scrolls.
export function RouteLine() {
  return (
    <div className="route" aria-hidden="true">
      <div className="route-key">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#0c0d11" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 2.5 V13 M3.5 8.5 L8 13 L12.5 8.5" />
        </svg>
      </div>
    </div>
  );
}

export function Stop({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-20 pt-24 md:pt-32">
      <span className="stop" aria-hidden="true" />
      <h2 id={`${id}-title`} className="text-[32px] leading-tight font-medium tracking-tight md:text-[44px]">
        {title}
      </h2>
      {children}
    </section>
  );
}
