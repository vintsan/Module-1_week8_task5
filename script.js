// Функция проверки наличия согласия на использование Cookies
function checkCookieConsent() {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
        // Отображение уведомления, если согласие не было дано ранее
        document.getElementById('cookieMessage').style.display = 'block';
    }
}

// Функция обработки нажатия кнопки "Прекрасно"
function acceptCookies() {
    // Сохранение согласия в LocalStorage
    localStorage.setItem('cookieConsent', true);
    // Скрытие уведомления
    document.getElementById('cookieMessage').style.display = 'none';
}

// Проверка согласия при загрузке страницы
window.addEventListener('load', () => {
    checkCookieConsent();
});