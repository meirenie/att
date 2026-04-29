// --- Управление состоянием авторизации ---
let currentUser = null;

const authContainer = document.getElementById('authContainer');
const loginModal = document.getElementById('loginModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const performLoginBtn = document.getElementById('performLoginBtn');

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = type === 'success' ? '#0055FF' : '#B200FF';
    toast.style.color = 'white';
    toast.style.padding = '14px 28px';
    toast.style.borderRadius = '60px';
    toast.style.fontWeight = '500';
    toast.style.zIndex = '1001';
    toast.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
    toast.style.fontFamily = "'Inter', sans-serif";
    toast.style.backdropFilter = 'blur(4px)';
    document.body.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3000);
}

function updateAuthUI() {
    if (currentUser) {
        authContainer.innerHTML = `
            <div class="user-status">
                <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                <span class="user-name">${currentUser.name}</span>
                <button class="logout-btn" id="logoutBtn">Выйти</button>
            </div>
        `;
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            currentUser = null;
            updateAuthUI();
            showToast('Вы вышли из личного кабинета', 'info');
        });
    } else {
        authContainer.innerHTML = `<button class="btn-outline" id="openLoginBtn">Вход в кабинет</button>`;
        document.getElementById('openLoginBtn')?.addEventListener('click', () => {
            loginModal.classList.add('active');
        });
    }
}

function performLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email) {
        showToast('Введите email или логин', 'error');
        return;
    }
    if (password !== 'code2026') {
        showToast('Неверный пароль. Используйте пароль: code2026', 'error');
        return;
    }

    let userName = email.split('@')[0];
    if (userName.length > 16) userName = userName.slice(0, 14);
    userName = userName.replace(/[^a-zA-Zа-яА-Я0-9]/g, '');
    if (!userName) userName = 'CyberFan';

    currentUser = { name: userName, email: email };
    updateAuthUI();
    loginModal.classList.remove('active');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    showToast(`Добро пожаловать, ${userName}! Вы вошли в кибер-кабинет 2026.`, 'success');
}

// Инициализация модального окна
document.getElementById('openLoginBtn')?.addEventListener('click', () => loginModal.classList.add('active'));
closeModalBtn?.addEventListener('click', () => loginModal.classList.remove('active'));
window.addEventListener('click', (e) => { if (e.target === loginModal) loginModal.classList.remove('active'); });
performLoginBtn?.addEventListener('click', performLogin);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && loginModal.classList.contains('active')) loginModal.classList.remove('active'); });

// Бронирование билетов
document.getElementById('heroTicketBtn')?.addEventListener('click', () => {
    if (currentUser) {
        showToast(`✅ ${currentUser.name}, бронирование открыто! Билет на CYBER FEST 2026 скоро придёт на почту.`, 'success');
    } else {
        showToast('🔐 Войдите в личный кабинет, чтобы забронировать билет.', 'info');
        loginModal.classList.add('active');
    }
});

// Подписка на новости
document.getElementById('subscribeBtn')?.addEventListener('click', () => {
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    if (!name || !email) {
        showToast('Заполните имя и email для подписки.', 'error');
        return;
    }
    if (!email.includes('@')) {
        showToast('Введите корректный email.', 'error');
        return;
    }
    showToast(`Спасибо, ${name}! Вы подписаны на кибер-новости 2026.`, 'success');
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
});

// Плавная навигация по якорям
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = link.getAttribute('href');
        if (target && target.startsWith('#')) {
            e.preventDefault();
            document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Drag-скролл для горизонтального слайдера спикеров
const scroller = document.getElementById('speakersScroll');
if (scroller) {
    let isDown = false, startX, scrollLeft;
    scroller.addEventListener('mousedown', (e) => { 
        isDown = true; 
        scroller.style.cursor = 'grabbing'; 
        startX = e.pageX - scroller.offsetLeft; 
        scrollLeft = scroller.scrollLeft; 
    });
    scroller.addEventListener('mouseleave', () => { 
        isDown = false; 
        scroller.style.cursor = 'grab'; 
    });
    scroller.addEventListener('mouseup', () => { 
        isDown = false; 
        scroller.style.cursor = 'grab'; 
    });
    scroller.addEventListener('mousemove', (e) => { 
        if (!isDown) return; 
        e.preventDefault(); 
        const x = e.pageX - scroller.offsetLeft; 
        scroller.scrollLeft = scrollLeft - (x - startX) * 1.2; 
    });
    scroller.style.cursor = 'grab';
}

// Инициализация UI при загрузке
updateAuthUI();