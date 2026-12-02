import { useContext } from 'react';
import { SiteContent } from '../cms/context';
import { RouteAction } from './RouteAction';
import { automationCallLabel } from '../site/config';
import { useSite } from '../site/runtime';
import { primaryNavigation } from '../site/primary-navigation';
export function MobileMenu() {
  const { site } = useContext(SiteContent);
  const { pathname } = useSite();
  return <div className="mobile-menu">
    <div className="mobile-menu-head">
      <RouteAction to="home" aria-label="Orsen Labs home"><img src="/images/orsen-logo-black-640-v1.webp" width="640" height="111" alt="Orsen Labs"/></RouteAction>
      <RouteAction to="dismiss" className="circle-button" data-dialog-close aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></RouteAction>
    </div>
    <nav aria-label="Mobile navigation">
      {primaryNavigation.map(({ label, to, links }) => (
        to === 'portfolio' ? (
          <details className="mobile-project-menu" key={to}>
            <summary className="mobile-major mobile-row">
              <span className="header-nav-label">{label}</span>
              <span className="mobile-project-indicator" aria-hidden="true">+</span>
            </summary>
            <div className="mobile-project-options">
              {links.map(([name, target]) => (
                <RouteAction key={target} to={target}>{name}</RouteAction>
              ))}
            </div>
          </details>
        ) : (
          <RouteAction className="mobile-major mobile-row" key={to} to={to}>
            <span className="header-nav-label">{label}</span>
          </RouteAction>
        )
      ))}
      {site.links?.filter(link => link.placement === 'header').map(link =>
        <a className="mobile-major mobile-row" href={link.href} key={link.id}><span className="header-nav-label">{link.label}</span></a>)}
    </nav>
    <RouteAction to="contact" className="pill pill-dark mobile-contact">{pathname === '/' ? automationCallLabel : 'Let’s talk'}</RouteAction>
  </div>;
}
