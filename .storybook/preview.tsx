import '@astryxdesign/theme-neutral/fonts.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import type {Decorator, Preview} from '@storybook/react-vite';
import {useState, type ReactNode} from 'react';
import {MemoryRouter} from 'react-router';
import type {User} from '../src/domain/auth';
import type {Role} from '../src/domain/member';
import {createServices} from '../src/composition';
import {AppProviders} from '../src/presentation/AppProviders';

/** Storage di memori agar story tidak menyentuh data aplikasi. */
function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
    clear: () => data.clear(),
    key: (index) => [...data.keys()][index] ?? null,
    get length() {
      return data.size;
    },
  };
}

interface ShellProps {
  route: string;
  isSignedIn: boolean;
  role: Role;
  isDark: boolean;
  children: ReactNode;
}

function StoryShell({route, isSignedIn, role, isDark, children}: ShellProps) {
  const [services] = useState(() => createServices(memoryStorage(), memoryStorage()));
  const [user, setUser] = useState<User | null>(isSignedIn ? {name: role, email: `${role}@example.com`, role} : null);

  return (
    <AppProviders services={services} session={{user, setUser, isDark, toggleMode: () => {}}}>
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    </AppProviders>
  );
}

const withApp: Decorator = (Story, {parameters, globals, id}) => (
  <StoryShell key={id} route={parameters.route ?? '/'} isSignedIn={parameters.isSignedIn ?? true} role={parameters.role ?? 'admin'} isDark={globals.mode === 'dark'}>
    <Story />
  </StoryShell>
);

const preview: Preview = {
  decorators: [withApp],
  globalTypes: {
    mode: {
      description: 'Mode warna',
      toolbar: {title: 'Mode', icon: 'mirror', items: [{value: 'light', title: 'Terang'}, {value: 'dark', title: 'Gelap'}], dynamicTitle: true},
    },
  },
  initialGlobals: {mode: 'light'},
};

export default preview;
