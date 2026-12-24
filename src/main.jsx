import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
// Go full screen on the first button tap (Tap to Enter)
function goFullScreen(event) {
  if (!event.target.closest('button')) return;
  document.removeEventListener('click', goFullScreen, true);

  const isPhone = window.matchMedia('(max-width: 767px)').matches;
  const page = document.documentElement;
  if (isPhone && page.requestFullscreen) {
    page.requestFullscreen({ navigationUI: 'hide' }).catch(() => { });
  }
}
document.addEventListener('click', goFullScreen, true);