
import './home.css';

export function renderHome(root, authData) {
    const { user, wallet } = authData;

    root.innerHTML = `
        <main class="page home-test">
            <div class="home-test__content">
                <h1>Topify</h1>
                <p class="home-test__status">
                    Telegram autentifikatsiyasi muvaffaqiyatli!
                </p>

                <section class="home-test__card">
                    <h2>Foydalanuvchi ma'lumotlari</h2>

                    <p><b>ID:</b> ${user.id ?? '—'}</p>
                    <p><b>Ism:</b> ${user.first_name ?? '—'}</p>
                    <p><b>Familiya:</b> ${user.last_name ?? '—'}</p>
                    <p><b>Username:</b> ${user.username ? '@' + user.username : '—'}</p>
                    <p><b>Til:</b> ${user.language_code ?? '—'}</p>
                </section>

                <section class="home-test__card">
                    <h2>Wallet</h2>
                    <p><b>Balance:</b> ${wallet?.balance ?? '—'}</p>
                </section>
            </div>
        </main>
    `;
}
