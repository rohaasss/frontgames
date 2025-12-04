// Данные меню (цены в сомах)
const menuItems = [
    // Напитки
    {
        id: 1,
        name: "Кофе Латте",
        description: "Ароматный кофе с молоком и нежной пенкой",
        price: 150,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400&h=300&fit=crop",
        tags: ["vegetarian"]
    },
    {
        id: 2,
        name: "Мохито",
        description: "Освежающий коктейль с лаймом, мятой и ромом",
        price: 350,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Фреш апельсин-морковь",
        description: "Свежевыжатый сок из апельсинов и моркови",
        price: 180,
        category: "drinks",
        tags: ["vegetarian"]
    },
    {
        id: 4,
        name: "Чай зеленый",
        description: "Ароматный зеленый чай с мятой",
        price: 100,
        category: "drinks",
        tags: ["vegetarian"]
    },

    // Основные блюда
    {
        id: 5,
        name: "Стейк Рибай",
        description: "Мраморная говядина 300г с розмарином и овощами гриль",
        price: 850,
        category: "main",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Паста Карбонара",
        description: "Спагетти с беконом, сыром пармезан и сливочным соусом",
        price: 420,
        category: "main",
        image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Лосось на гриле",
        description: "Филе лосося с лимонным соусом и зеленой фасолью",
        price: 650,
        category: "main",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Плов",
        description: "Узбекский плов с бараниной и морковью",
        price: 450,
        category: "main",
        tags: ["spicy"]
    },

    // Десерты
    {
        id: 9,
        name: "Тирамису",
        description: "Классический итальянский десерт с кофе и маскарпоне",
        price: 320,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop",
        tags: ["vegetarian"]
    },
    {
        id: 10,
        name: "Чизкейк Нью-Йорк",
        description: "Нежный чизкейк с ягодным соусом",
        price: 280,
        category: "desserts",
        tags: ["vegetarian"]
    },
    {
        id: 11,
        name: "Шоколадный фондан",
        description: "Теплый шоколадный кекс с жидкой сердцевиной",
        price: 300,
        category: "desserts",
        tags: ["vegetarian"]
    },
    {
        id: 12,
        name: "Мороженое пломбир",
        description: "Классическое мороженое с шоколадным соусом",
        price: 150,
        category: "desserts",
        tags: ["vegetarian"]
    },

    // Закуски
    {
        id: 13,
        name: "Брускетта с томатами",
        description: "Хрустящий хлеб с помидорами черри и базиликом",
        price: 240,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop",
        tags: ["vegetarian"]
    },
    {
        id: 14,
        name: "Креветки в чесночном соусе",
        description: "Тигровые креветки в сливочно-чесночном соусе",
        price: 520,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        tags: ["spicy"]
    },
    {
        id: 15,
        name: "Сырная тарелка",
        description: "Ассорти из 5 видов сыров с орехами и медом",
        price: 400,
        category: "appetizers",
        tags: ["vegetarian"]
    },
    {
        id: 16,
        name: "Картофель фри",
        description: "Хрустящий картофель с соусами",
        price: 180,
        category: "appetizers",
        tags: ["vegetarian"]
    }
];

// Инициализация данных пользователей
let users = JSON.parse(localStorage.getItem('restaurant_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('current_user')) || null;
let bonuses = JSON.parse(localStorage.getItem('user_bonuses')) || {};

// Если это первый запуск, создаем тестового пользователя
if (users.length === 0) {
    users = [
        {
            id: 1,
            name: "Тестовый пользователь",
            email: "test@test.com",
            password: "123"
        }
    ];
    localStorage.setItem('restaurant_users', JSON.stringify(users));

    // Даем тестовому пользователю начальные бонусы
    bonuses["test@test.com"] = 100;
    localStorage.setItem('user_bonuses', JSON.stringify(bonuses));
}

// DOM элементы
const menuContainer = document.getElementById('menuItems');
const categoryButtons = document.querySelectorAll('.category-btn');
const authModal = document.getElementById('authModal');
const gameModal = document.getElementById('gameModal');
const getBonusesBtn = document.getElementById('getBonusesBtn');
const guestButtons = document.getElementById('guestButtons');
const userButtons = document.getElementById('userButtons');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const gameArea = document.getElementById('gameArea');
const gameTimer = document.getElementById('gameTimer');
const gameScore = document.getElementById('gameScore');
const gameBonuses = document.getElementById('gameBonuses');

// Карусель элементы
const carouselSlides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;

// Игра переменные
let gameInterval;
let gameTime = 30;
let score = 0;
let gameActive = false;
const fallingItems = ['🍕', '🍔', '🍟', '🍦', '🍩', '🍎', '🍇', '🥑'];

// ========== ФУНКЦИИ ДЛЯ МЕНЮ ==========

// Функция загрузки меню
function loadMenu(category = 'all') {
    menuContainer.innerHTML = '';

    const filteredItems = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    filteredItems.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.style.animationDelay = `${index * 0.1}s`;

        const tagsHTML = item.tags ? item.tags.map(tag =>
            `<span class="tag ${tag}">${tag === 'vegetarian' ? '🌱 Вегетарианское' : '🌶️ Острое'}</span>`
        ).join('') : '';

        menuItem.innerHTML = `
            ${item.image ? `<img src="${item.image}" alt="${item.name}" class="menu-item-image">` : ''}
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-tags">${tagsHTML}</div>
            </div>
        `;

        menuContainer.appendChild(menuItem);
    });
}

// Функция фильтрации по категории
function filterByCategory(category) {
    // Анимация для кнопок категорий
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Анимация для элементов меню
    menuContainer.style.opacity = '0';
    setTimeout(() => {
        loadMenu(category);
        menuContainer.style.opacity = '1';
    }, 300);
}

// ========== ФУНКЦИИ ДЛЯ КАРУСЕЛИ ==========

function showSlide(n) {
    carouselSlides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlide = (n + carouselSlides.length) % carouselSlides.length;

    carouselSlides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Добавляем анимацию
    carouselSlides[currentSlide].classList.add('animate__fadeIn');
    setTimeout(() => {
        carouselSlides[currentSlide].classList.remove('animate__fadeIn');
    }, 1000);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// ========== ФУНКЦИИ ДЛЯ МОДАЛЬНЫХ ОКОН ==========

function openModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ========== ФУНКЦИИ ДЛЯ ПОЛЬЗОВАТЕЛЯ ==========

// Функция обновления информации о пользователе
function updateUserInfo() {
    if (currentUser) {
        // Показываем кнопку "Личный кабинет", скрываем "Войти/Регистрация"
        guestButtons.style.display = 'none';
        userButtons.style.display = 'block';
        console.log('Пользователь авторизован:', currentUser.email);
    } else {
        // Показываем "Войти/Регистрация", скрываем "Личный кабинет"
        guestButtons.style.display = 'flex';
        userButtons.style.display = 'none';
        console.log('Пользователь не авторизован');
    }
}

// Функция входа
function loginUser(email, password) {
    console.log('Попытка входа для:', email);

    // Ищем пользователя
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('current_user', JSON.stringify(currentUser));
        console.log('Вход успешен:', user.name);
        return { success: true, user };
    } else {
        console.log('Ошибка входа: неверные данные');
        return { success: false, message: 'Неверный email или пароль' };
    }
}

// Функция регистрации
function registerUser(name, email, password) {
    console.log('Попытка регистрации:', email);

    // Проверяем, существует ли уже пользователь
    if (users.some(u => u.email === email)) {
        console.log('Ошибка: пользователь уже существует');
        return { success: false, message: 'Пользователь с таким email уже существует' };
    }

    // Создаем нового пользователя
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        registeredAt: new Date().toISOString()
    };

    // Добавляем пользователя
    users.push(newUser);
    localStorage.setItem('restaurant_users', JSON.stringify(users));

    // Даем начальные бонусы новому пользователю
    bonuses[email] = 50; // 50 сом приветственных бонусов
    localStorage.setItem('user_bonuses', JSON.stringify(bonuses));

    // Автоматически входим
    currentUser = newUser;
    localStorage.setItem('current_user', JSON.stringify(currentUser));

    console.log('Регистрация успешна:', name);
    return { success: true, user: newUser };
}

// ========== ФУНКЦИИ ДЛЯ ИГРЫ ==========

function startGame() {
    if (gameActive) return;

    if (!currentUser) {
        alert('Пожалуйста, войдите в систему для игры!');
        openModal(authModal);
        return;
    }

    gameActive = true;
    score = 0;
    gameTime = 30;
    gameScore.textContent = score;
    gameTimer.textContent = gameTime;
    gameArea.innerHTML = '';

    // Таймер
    gameInterval = setInterval(() => {
        gameTime--;
        gameTimer.textContent = gameTime;

        if (gameTime <= 0) {
            endGame();
        }
    }, 1000);

    // Создание падающих предметов
    const itemInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(itemInterval);
            return;
        }

        createFallingItem();
    }, 500);
}

function createFallingItem() {
    const item = document.createElement('div');
    item.className = 'falling-item';
    item.textContent = fallingItems[Math.floor(Math.random() * fallingItems.length)];

    // Случайный цвет
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#6B48FF', '#FF8E53'];
    item.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Случайная позиция
    const left = Math.random() * (gameArea.offsetWidth - 50);
    item.style.left = `${left}px`;
    item.style.top = '-50px';

    // Скорость
    const speed = 2 + Math.random() * 3;

    gameArea.appendChild(item);

    // Анимация падения
    let position = -50;
    const fallInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(fallInterval);
            item.remove();
            return;
        }

        position += speed;
        item.style.top = `${position}px`;

        // Если упал за пределы
        if (position > gameArea.offsetHeight) {
            clearInterval(fallInterval);
            item.remove();
        }
    }, 20);

    // Клик по предмету
    item.addEventListener('click', () => {
        score += 10;
        gameScore.textContent = score;

        // Анимация при клике
        item.style.transform = 'scale(1.5)';
        item.style.opacity = '0.5';

        setTimeout(() => {
            item.remove();
        }, 200);
    });
}

function endGame() {
    gameActive = false;
    clearInterval(gameInterval);

    // Начисление бонусов
    const earnedBonuses = Math.floor(score / 5);
    if (currentUser && earnedBonuses > 0) {
        if (!bonuses[currentUser.email]) bonuses[currentUser.email] = 0;
        bonuses[currentUser.email] += earnedBonuses;
        localStorage.setItem('user_bonuses', JSON.stringify(bonuses));

        gameBonuses.textContent = earnedBonuses + ' сом';
        updateUserInfo();

        // Показываем сообщение
        const message = document.createElement('div');
        message.className = 'game-message';
        message.innerHTML = `
            <h3>🎉 Поздравляем!</h3>
            <p>Вы заработали ${earnedBonuses} сом!</p>
        `;
        message.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            text-align: center;
            z-index: 10;
        `;

        gameArea.appendChild(message);

        setTimeout(() => {
            message.remove();
        }, 3000);

        alert(`Игра окончена! Вы заработали ${earnedBonuses} сом!`);
    } else {
        alert('Игра окончена! Попробуйте еще раз!');
    }
}

// ========== ОБРАБОТЧИКИ СОБЫТИЙ ==========

// События для категорий меню
categoryButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        // Анимация для кнопки
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);

        filterByCategory(button.dataset.category);
    });
});

// События для карусели
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
});

// События для модальных окон
getBonusesBtn.addEventListener('click', () => {
    if (!currentUser) {
        alert('Пожалуйста, войдите в систему для получения бонусов!');
        openModal(authModal);
    } else {
        openModal(gameModal);
    }
});

// Кнопки входа/регистрации
loginBtn.addEventListener('click', () => {
    console.log('Клик по кнопке Войти');
    document.querySelector('[data-tab="login"]').click();
    openModal(authModal);
});

registerBtn.addEventListener('click', () => {
    console.log('Клик по кнопке Регистрация');
    document.querySelector('[data-tab="register"]').click();
    openModal(authModal);
});

// Закрытие модальных окон
document.querySelectorAll('.close-modal').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
        const modal = this.closest('.modal');
        closeModal(modal);
    });
});

// Клик вне модального окна
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Переключение вкладок в модальном окне
document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', function() {
        const tabName = this.dataset.tab;

        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        document.getElementById(`${tabName}Tab`).classList.add('active');
    });
});

// Форма входа
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Отправка формы входа');

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const result = loginUser(email, password);

    if (result.success) {
        alert(`Добро пожаловать, ${result.user.name}!`);
        closeModal(authModal);
        updateUserInfo();
        this.reset();
    } else {
        alert(result.message);
    }
});

// Форма регистрации
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Отправка формы регистрации');

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    // Простая валидация
    if (!name || !email || !password) {
        alert('Пожалуйста, заполните все поля!');
        return;
    }

    if (password.length < 3) {
        alert('Пароль должен быть не менее 3 символов!');
        return;
    }

    const result = registerUser(name, email, password);

    if (result.success) {
        alert(`Регистрация успешна! Добро пожаловать, ${result.user.name}! Вам начислено 50 приветственных бонусов!`);
        closeModal(authModal);
        updateUserInfo();
        this.reset();
    } else {
        alert(result.message);
    }
});

// Начать игру
startGameBtn.addEventListener('click', startGame);

// ========== ИНИЦИАЛИЗАЦИЯ ==========

document.addEventListener('DOMContentLoaded', () => {
    console.log('Страница загружена');

    // Загружаем меню
    loadMenu();

    // Обновляем информацию пользователя
    updateUserInfo();

    // Добавляем анимации для заголовков
    document.querySelectorAll('.section-title').forEach(title => {
        title.classList.add('animate__animated', 'animate__fadeInUp');
    });

    // Автопереключение карусели
    setInterval(nextSlide, 5000);

    // Выводим информацию о пользователях в консоль для отладки
    console.log('Все пользователи:', users);
    console.log('Текущий пользователь:', currentUser);
    console.log('Бонусы:', bonuses);
});

// Анимация при загрузке страницы
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});