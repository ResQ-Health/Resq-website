import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { ClinicianSignIn } from './ClinicianSignIn';
import { PatientSignIn } from './PatientSignIn';
import { ProviderSignIn } from './ProviderSignIn';
import { startClientAuth } from './clientApiRuntime';
import { startClinicianAuth } from './clinicianApiRuntime';
import type { AuthRole, AuthView } from './view';

const routes = {
  '/sign-in': { role: 'patient', Page: PatientSignIn },
  '/sign-in/provider': { role: 'provider', Page: ProviderSignIn },
  '/sign-in/clinician': { role: 'doctor', Page: ClinicianSignIn },
} satisfies Record<string, { role: AuthRole; Page: typeof PatientSignIn }>;

const path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') as keyof typeof routes;
const config = routes[path];
const container = document.getElementById('root');

if (config && container) {
  const { role, Page } = config;
  const root = createRoot(container);
  const renderView = (view: AuthView) => {
    // Focus and field prefills run immediately after the runtime's render callback.
    flushSync(() => root.render(<Page view={view} />));
  };
  const dispose =
    role === 'doctor'
      ? startClinicianAuth(renderView)
      : startClientAuth(role, renderView);
  import.meta.hot?.dispose(() => {
    dispose();
    root.unmount();
  });
}
