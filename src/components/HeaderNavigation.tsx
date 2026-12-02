import { useContext, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { RouteAction } from './RouteAction';
import { SiteContent } from '../cms/context';
import { primaryNavigation, type NavigationSection } from '../site/primary-navigation';
import { automationCallLabel } from '../site/config';
import { routeForPath } from '../site/routes.mjs';
import { useSite } from '../site/runtime';

const contact: NavigationSection = {
  label: 'Let’s talk',
  to: 'contact-page',
  links: [],
};

export function HeaderNavigation() {
  const id = useId();
  const { site } = useContext(SiteContent);
  const currentPage = routeForPath(useSite().pathname)?.id;
  const extra = site.links?.filter(link => link.placement === 'header') ?? [];
  const [active, setActive] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const focusOnOpen = useRef<string | null>(null);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!active) return;

    const trigger = document.getElementById(`${id}-${active}-trigger`);
    const disclosure = trigger?.parentElement;
    if (focusOnOpen.current === active) {
      focusOnOpen.current = null;
      disclosure?.querySelector<HTMLElement>('.header-dropdown-panel a')?.focus();
    }

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !disclosure?.contains(event.target)) setActive(null);
    }

    function dismissOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setActive(null);
      if (disclosure?.contains(document.activeElement)) {
        event.preventDefault();
        trigger?.focus({ preventScroll: true });
      }
    }

    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [active, id]);

  function renderSection({ label, to, links, disclosure }: NavigationSection) {
    if (!links.length) {
      const isContact = to === contact.to;
      return <RouteAction key={to} to={to} className={isContact ? 'header-dropdown-trigger header-contact' : 'header-dropdown-trigger header-nav-link'}
        aria-current={currentPage === to ? 'page' : undefined}
        data-node-label={isContact ? 'Masthead Contact Button' : 'Header Navigation Link'} onClick={() => setActive(null)}>
        <span className="header-nav-label">{label}</span>
      </RouteAction>;
    }

    const isContact = to === contact.to;
    const open = active === to;
    const panelId = `${id}-${to}-panel`;
    const close = () => {
      if (focusOnOpen.current === to) focusOnOpen.current = null;
      setActive(current => current === to ? null : current);
    };
    const triggerProps = {
      id: `${id}-${to}-trigger`,
      className: isContact ? 'header-dropdown-trigger header-contact' : 'header-dropdown-trigger header-nav-link',
      'data-node-label': isContact ? 'Masthead Contact Button' : 'Header Navigation Link',
      'aria-expanded': open,
      'aria-controls': panelId,
      'aria-keyshortcuts': 'ArrowDown',
      onKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        clearTimeout(closeTimer.current);
        if (open) {
          document.getElementById(panelId)?.querySelector('a')?.focus();
        } else {
          focusOnOpen.current = to;
          setActive(to);
        }
      },
    };

    return (
      <div key={to} className="header-dropdown-disclosure" data-nav-menu={to} data-open={open}
        onPointerEnter={event => {
          if (event.pointerType !== 'mouse') return;
          clearTimeout(closeTimer.current);
          focusOnOpen.current = null;
          setActive(to);
        }}
        onPointerLeave={event => {
          if (event.pointerType !== 'mouse' || !open) return;
          clearTimeout(closeTimer.current);
          const element = event.currentTarget;
          closeTimer.current = setTimeout(() => {
            if (!element.contains(document.activeElement)) close();
          }, 180);
        }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) close();
        }}>
        {disclosure ? (
          <button {...triggerProps} type="button" onClick={event => {
            clearTimeout(closeTimer.current);
            if (event.detail > 0 && window.matchMedia('(hover: hover)').matches) {
              if (open) document.getElementById(panelId)?.querySelector('a')?.focus();
              else setActive(to);
              return;
            }
            setActive(open ? null : to);
          }}><span className="header-nav-label">{label}</span></button>
        ) : (
          <RouteAction {...triggerProps} to={to} aria-current={currentPage === to ? 'page' : undefined}
            onClick={close}><span className="header-nav-label">{label}</span></RouteAction>
        )}
        <div className="header-dropdown-panel" id={panelId} inert={!open}>
          <div className="header-dropdown-inner">
            <div className="header-dropdown-content">
              <div className="header-dropdown-main">
                <div className="header-dropdown-grid">
                  {links.map(([name, target, description]) => (
                    <RouteAction key={target} to={target} className="header-dropdown-link"
                      aria-current={currentPage === target ? 'page' : undefined} onClick={close}>
                      <span className="header-dropdown-name">{name}</span>
                      {description && <span className="header-dropdown-description">{description}</span>}
                    </RouteAction>
                  ))}

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>
    <nav data-node-label="Primary Navigation Links" className="header-primary" aria-label="Primary">
      {primaryNavigation.map(renderSection)}
      {extra.length > 0 && <details className="cms-header-links" data-node-label="Additional header links">
        <summary className="header-dropdown-trigger header-nav-link"><span className="header-nav-label">More</span></summary>
        <div className="cms-header-links-panel">{extra.map(link =>
          <a key={link.id} className="cms-header-extra-link" href={link.href}>{link.label}</a>)}</div>
      </details>}
    </nav>
    {renderSection(currentPage === 'home' ? { ...contact, label: automationCallLabel } : contact)}
  </>;
}
