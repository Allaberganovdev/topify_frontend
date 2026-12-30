
import './styles/global.css';

import { renderSplash } from './pages/splash/splash.js';

// Application root
const app = document.querySelector('#app');

// Telegram WebApp
const tg = window.Telegram?.WebApp;

tg?.ready();
tg?.expand();

// Initial scene
renderSplash(app);
