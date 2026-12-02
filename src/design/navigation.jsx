// Adapted from the user's approved Wonder export. Layout and copy retained.
import { RouteAction } from "../components/RouteAction";
import { HeaderNavigation } from "../components/HeaderNavigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CmsShared } from "../cms/context";
import { darkBehindHeader } from "../site/background-tone.mjs";
function SiteNavigation({
  light = false,
  darkScroll = false
}) {
  const [scrolled, setScrolled] = useState(false);
  const [darkBackground, setDarkBackground] = useState(darkScroll);
  const [portalReady, setPortalReady] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector('.home-hero-frame');
      const header = document.querySelector('.masthead-alignment');
      const headerHeight = header?.getBoundingClientRect().height ?? 82;
      const pastHero = hero ? hero.getBoundingClientRect().bottom <= headerHeight + 1 : window.scrollY > 24;
      setScrolled(pastHero);
      if (pastHero) setDarkBackground(darkBehindHeader(header, headerHeight, darkScroll));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    setPortalReady(true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [darkScroll]);
  const header = <div data-node-label="Masthead Alignment" data-light={light} data-scrolled={scrolled} data-dark-scroll={darkScroll} data-contrast={darkBackground ? 'dark' : 'light'} className="masthead-alignment group/site-nav flex w-full max-w-[1320px] min-h-[77px] justify-between items-center mx-auto my-0 gap-3 max-[1100px]:min-h-[66px]">
          <RouteAction data-node-label="Omni Labs Brand Lockup" className="flex w-fit shrink-0 items-center [color:var(--nura-white)] [font-family:var(--omni-interface-font)] gap-[5px] cursor-pointer transition-opacity hover:opacity-85 active:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)] group-data-[light=true]/site-nav:[color:var(--nura-ink)]" to="home" aria-label={"Orsen Labs home"}>
            <img data-node-label="Omni Labs Logo" src={light ? "/images/orsen-logo-black-640-v1.webp" : "/images/orsen-logo-white-640-v1.webp"} alt="Orsen Labs" width="640" height="111" fetchPriority="high" className="block h-auto object-contain" />
          </RouteAction>
          <HeaderNavigation />

<RouteAction to="menu" aria-label="Open menu" aria-haspopup="dialog" className="header-menu-toggle size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--omni-light-copy)] text-[var(--nura-white)] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-[19px]"><path d="M4 7h16M4 12h16M4 17h16" /></svg></RouteAction>
</div>;
  const sharedHeader = <CmsShared name="masthead">{header}</CmsShared>;
  return portalReady ? createPortal(sharedHeader, document.body) : sharedHeader;
}
export { SiteNavigation };
