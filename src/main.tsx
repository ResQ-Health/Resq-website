import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import type { ReactElement } from 'react';
import { CookieNotice } from './CookieNotice';
import { DiagnosticServices } from './DiagnosticServices';
import { Header } from './Header';
import { HomeHero } from './HomeHero';
import { HomeSections, SiteFooter } from './HomeSections';
import { currentService, ServicePage } from './ServicePage';
import { About } from './marketing/About';
import { Blog } from './marketing/Blog';
import { Clinicians } from './marketing/Clinicians';
import { HelpCentre } from './marketing/HelpCentre';
import { Privacy } from './marketing/Privacy';
import { Providers } from './marketing/Providers';
import { Terms } from './marketing/Terms';
import type { MarketingView } from './marketing/view';
import './HomeHero.css';

const container = document.getElementById('react-header');

if (container) {
  container.style.display = 'contents';
  createRoot(container).render(<><Header /><CookieNotice /></>);
}

const sections: { id: string; element: ReactElement; container?: HTMLElement; root?: Root }[] = [
  { id: 'react-hero', element: <HomeHero /> },
  { id: 'react-services', element: <DiagnosticServices /> },
  { id: 'react-home-sections', element: <HomeSections /> },
  { id: 'react-footer', element: <SiteFooter /> },
];
let previousRevision = -1;
let serviceContainer: HTMLElement | null = null;
let serviceRoot: Root | undefined;
let serviceSlug: string | undefined;
let marketingContainer: HTMLElement | null = null;
let marketingRoot: Root | undefined;

const marketingPages = {
  about: About,
  blog: Blog,
  clin: Clinicians,
  help: HelpCentre,
  privacy: Privacy,
  prov: Providers,
  terms: Terms,
};

type HandoffSelection = {
  tab: 'find' | 'help';
  service: string;
  revision: number;
  page: keyof typeof marketingPages;
  view: MarketingView;
};

function mountSections(selection?: HandoffSelection) {
  for (const section of sections) {
    const target = document.getElementById(section.id) ?? undefined;
    if (target === section.container) continue;

    section.root?.unmount();
    section.container = target;
    section.root = target ? createRoot(target) : undefined;
    if (section.id === 'react-hero') previousRevision = -1;
    if (section.root) flushSync(() => section.root?.render(section.element));
  }
  const serviceTarget = document.getElementById('react-service-page');
  if (serviceTarget !== serviceContainer) {
    serviceRoot?.unmount();
    serviceContainer = serviceTarget;
    serviceRoot = serviceTarget ? createRoot(serviceTarget) : undefined;
    serviceSlug = undefined;
  }
  const service = serviceTarget ? currentService() : undefined;
  if (serviceRoot && service && service.slug !== serviceSlug) {
    serviceSlug = service.slug;
    flushSync(() => serviceRoot?.render(<ServicePage key={service.slug} service={service} />));
  }
  const marketingTarget = document.getElementById('react-marketing');
  if (marketingTarget !== marketingContainer) {
    marketingRoot?.unmount();
    marketingContainer = marketingTarget;
    marketingRoot = marketingTarget ? createRoot(marketingTarget) : undefined;
  }
  const Page = selection && marketingPages[selection.page];
  if (marketingRoot && Page && selection) {
    marketingRoot.render(<Page view={selection.view} />);
  }
  if (sections[0].root && selection && selection.revision !== previousRevision) {
    previousRevision = selection.revision;
    document.dispatchEvent(new CustomEvent('resq:finder-selection', { detail: selection }));
  }
}

mountSections();
document.addEventListener('resq:handoff-render', (event) => {
  mountSections((event as CustomEvent<HandoffSelection>).detail);
});
document.dispatchEvent(new Event('resq:request-render'));
