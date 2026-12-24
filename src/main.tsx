import '@astryxdesign/theme-neutral/fonts.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {createServices} from '@/composition';
import {App} from '@/presentation/App';

const services = createServices(localStorage, sessionStorage, {
  apiUrl: import.meta.env.VITE_API_URL,
  onUnauthorized: () => location.assign('/login'),
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App services={services} />
  </StrictMode>,
);
