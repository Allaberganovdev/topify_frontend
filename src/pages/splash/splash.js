
import './splash.css';

const API_URL = 'https://topifybot.allaberganovdev.workers.dev';
const MIN_SPLASH_TIME = 2000;

// Delay helper
const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

// Authenticate Telegram user
async function authenticate() {
    const initData = window.Telegram?.WebApp?.initData ?? '';

    if (!initData) {
        console.error('[Topify Auth] Telegram initData mavjud emas.');
        return null;
    }

    const response = await fetch(`${API_URL}/auth`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ initData })
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
        console.error('[Topify Auth]', {
            status: response.status,
            response: data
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
                    src="/icons/file_000000002ac091f8a55fb8e085527dd4.png"
                    alt="Topify"
                    class="splash-logo"
                >

                <div class="splash-loader"></div>

            </div>
        </main>
    `;

    startAuthentication(root);
}

// Authentication process
async function startAuthentication(root) {
    try {
        // Auth va minimal Splash vaqti parallel ishlaydi
        const [authData] = await Promise.all([
            authenticate(),
            delay(MIN_SPLASH_TIME)
        ]);

        // Authentication failed
        if (!authData) {
            console.error('[Topify] Authentication failed.');
            return;
        }

        // Load Home page
        const { renderHome } = await import('../home/home.js');

        renderHome(root, authData);

    } catch (error) {
        console.error('[Topify] Authentication error:', error);
    }
}
