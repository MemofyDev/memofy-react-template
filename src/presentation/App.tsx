import {useState} from 'react';
import {BrowserRouter} from 'react-router';
import {AppProviders} from '@/presentation/AppProviders';
import {AppRoutes} from '@/presentation/AppRoutes';
import {ErrorBoundary} from '@/presentation/components/ErrorBoundary';
import type {Services} from '@/presentation/services';

export function App({services}: {services: Services}) {
  const [user, setUser] = useState(() => services.auth.currentUser());
  const [isDark, setIsDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const session = {user, setUser, isDark, toggleMode: () => setIsDark((dark) => !dark)};

  return (
    <AppProviders services={services} session={session}>
      <ErrorBoundary>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ErrorBoundary>
    </AppProviders>
  );
}
