// Файл для страницы личного кабинета (acc.html)

// DOM элементы
const userProfileName = document.getElementById('userProfileName');
const userProfileEmail = document.getElementById('userProfileEmail');
const profileBonuses = document.getElementById('profileBonuses');
const userLevel = document.getElementById('userLevel');
const userSince = document.getElementById('userSince');
const bonusHistory = document.getElementById('bonusHistory');
const gamesPlayed = document.getElementById('gamesPlayed');
const totalEarned = document.getElementById('totalEarned');
const bestScore = document.getElementById('bestScore');
const timePlayed = document.getElementById('timePlayed');
const logoutBtn = document.getElementById('logoutBtn');
const clearDataBtn = document.getElementById('clearDataBtn');

// Получаем данные из localStorage
let currentUser = JSON.parse(localStorage.getItem('current_user')) || null;
let bonuses = JSON.parse(localStorage.getItem('user_bonuses')) || {};
let gameStats = JSON.parse(localStorage.getItem('game_stats')) || {};

// Функция загрузки данных пользователя
function loadUserData() {
    if (!currentUser) {
        // Если пользователь не авторизован, перенаправляем на главную
        window.location.href = 'index.html';
        return;
    }

    // Основная информация
    userProfileName.textContent = currentUser.name;
    userProfileEmail.textContent = currentUser.email;

    // Бонусы
    const userBonus = bonuses[currentUser.email] || 0;
    profileBonuses.textContent = userBonus + ' сом';

    // Уровень на основе бонусов
    if (userBonus >= 1000) {
        userLevel.textContent = 'Эксперт';
    } else if (userBonus >= 500) {
        userLevel.textContent = 'Профи';
    } else if (userBonus >= 100) {
        userLevel.textContent = 'Любитель';
    } else {
        userLevel.textContent = 'Новичок';
    }

    // Дата регистрации (симулируем)
    userSince.textContent = 'Сегодня';

    // Статистика игр
    const stats = gameStats[currentUser.email] || {
        gamesPlayed: 0,
        totalEarned: 0,
        bestScore: 0,
        timePlayed: 0
    };

    gamesPlayed.textContent = stats.gamesPlayed;
    totalEarned.textContent = stats.totalEarned + ' сом';
    bestScore.textContent = stats.bestScore;
    timePlayed.textContent = Math.floor(stats.timePlayed / 60) + ' мин';

    // Загрузка истории бонусов
    loadBonusHistory();
}

// Функция загрузки истории бонусов
function loadBonusHistory() {
    const history = JSON.parse(localStorage.getItem('bonus_history')) || {};
    const userHistory = history[currentUser.email] || [];

    bonusHistory.innerHTML = '';

    if (userHistory.length === 0) {
        bonusHistory.innerHTML = `
            <div class="history-item">
                <i class="fas fa-info-circle"></i>
                <div>
                    <p>История пуста</p>
                    <small>Сыграйте в игру, чтобы получить бонусы!</small>
                </div>
            </div>
        `;
        return;
    }

    // Отображаем последние 10 записей
    userHistory.slice(-10).reverse().forEach(record => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const icon = record.type === 'game' ? 'fa-gamepad' : 'fa-gift';

        historyItem.innerHTML = `
            <i class="fas ${icon}"></i>
            <div>
                <p>${record.description}</p>
                <small>${record.date}, ${record.time}</small>
            </div>
        `;

        bonusHistory.appendChild(historyItem);
    });
}

// Функция добавления записи в историю
function addToHistory(description, type = 'game') {
    const now = new Date();
    const date = now.toLocaleDateString('ru-RU');
    const time = now.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });

    let history = JSON.parse(localStorage.getItem('bonus_history')) || {};
    if (!history[currentUser.email]) {
        history[currentUser.email] = [];
    }

    history[currentUser.email].push({
        description,
        date,
        time,
        type
    });

    // Храним только последние 50 записей
    if (history[currentUser.email].length > 50) {
        history[currentUser.email] = history[currentUser.email].slice(-50);
    }

    localStorage.setItem('bonus_history', JSON.stringify(history));
}

// Функция обновления статистики
function updateStats(score, earned, time) {
    if (!currentUser) return;

    if (!gameStats[currentUser.email]) {
        gameStats[currentUser.email] = {
            gamesPlayed: 0,
            totalEarned: 0,
            bestScore: 0,
            timePlayed: 0
        };
    }

    const stats = gameStats[currentUser.email];
    stats.gamesPlayed++;
    stats.totalEarned += earned;
    stats.timePlayed += time;

    if (score > stats.bestScore) {
        stats.bestScore = score;
    }

    localStorage.setItem('game_stats', JSON.stringify(gameStats));
}

// Обработчик выхода из системы
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('current_user');
    window.location.href = 'index.html';
});

// Обработчик очистки данных
clearDataBtn.addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите очистить все данные? Это действие нельзя отменить.')) {
        localStorage.clear();
        alert('Все данные очищены. Вы будете перенаправлены на главную страницу.');
        window.location.href = 'index.html';
    }
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();

    // Добавляем анимации
    document.querySelectorAll('.animate__animated').forEach(element => {
        element.classList.add('animate__fadeIn');
    });
});

// Добавим заглушки для истории, если она пуста (при первой загрузке)
if (!localStorage.getItem('bonus_history')) {
    const sampleHistory = {
        "test@test.com": [
            {
                description: "Игра 'Собери бонусы' - +50 сом",
                date: "Сегодня",
                time: "15:30",
                type: "game"
            },
            {
                description: "Игра 'Собери бонусы' - +30 сом",
                date: "Вчера",
                time: "18:45",
                type: "game"
            },
            {
                description: "Регистрационный бонус - +100 сом",
                date: "3 дня назад",
                time: "12:00",
                type: "gift"
            }
        ]
    };

    localStorage.setItem('bonus_history', JSON.stringify(sampleHistory));
}