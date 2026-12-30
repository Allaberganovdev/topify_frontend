
import './splash.css';

const API_URL = 'https://topifybot.allaberganovdev.workers.dev';
const MIN_SPLASH_TIME = 2000;

// Small delay helper
const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

// Authenticate user
async function authenticate() {
    const initData = window.Telegram?.WebApp?.initData ?? '';

    const response = await fetch(`${API_URL}/auth`, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({ initData })
    });

    const data = await response.json();

    if (!data.ok) {
        console.error('[Topify Auth]', {
            status: response.status,
            error: data.error
        });

        return null;
    }

    return {
        user: data.user,
        wallet: data.wallet
    };
}

// Render splash screen
export function renderSplash(root) {
    root.innerHTML = `
        <main class="splash">
            <div class="splash-content">
                <img
                    src="/icons/topify.png"
                    alt="Topify"
                    class="splash-logo"
                >
            </div>
        </main>
    `;

    // Start authentication and minimum splash timer together
    startAuthentication(root);
}

// Authentication process
async function startAuthentication(root) {
    try {
        const [authData] = await Promise.all([
            authenticate(),
            delay(MIN_SPLASH_TIME)
        ]);

        // Authentication failed
        if (!authData) return;

        // Load Home page after successful authentication
        const { renderHome } = await import('../home/home.js');

        renderHome(root, authData);

    } catch (error) {
        console.error('[Topify]', 'Authentication or loading error:', error);
    }
}
