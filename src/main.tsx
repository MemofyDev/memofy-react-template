import '@astryxdesign/theme-neutral/fonts.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {createServices} from '@/composition';
import {App} from '@/presentation/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App services={createServices(localStorage, sessionStorage)} />
  </StrictMode>,
);
