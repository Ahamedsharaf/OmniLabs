// Shared brand marks for the software collection and its case studies.
export function SoftwareBrand({ brand }) {
  if (brand === "gedgo") return <div className="software-brand-mark software-brand-mark--gedgo" aria-hidden="true">
    <img src="/images/gedgo-project-mark.webp" alt="" width="512" height="512" />
    <span>GedGO</span>
  </div>;
  if (brand === "aftermagic") return <div className="software-brand-mark software-brand-mark--aftermagic" aria-hidden="true">
    <img src="/images/aftermagic-project-mark.webp" alt="" width="1024" height="1024" />
    <span>Aftermagic</span>
  </div>;
  return <div className="software-brand-mark software-brand-mark--bluenet" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/><path d="M2 17c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/><path d="M2 7c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/></svg>
    <span>Bluenet</span>
  </div>;
}
