import { disableReactDevTools } from '@fvilers/disable-react-devtools';
import '@reactuiutils/horizontal-timeline/timeline.css';
import 'aos/dist/aos.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'react-vertical-timeline-component/style.min.css';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

import App from './App';
import { ObserverContextProvider } from './contexts/ObserverContextProvider';
import './index.css';

const NODE_ENV = import.meta.env;

if (!NODE_ENV.DEV) {
  disableReactDevTools();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ObserverContextProvider>
      <App />
    </ObserverContextProvider>
  </StrictMode>
);
