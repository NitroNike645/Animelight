// Функция для симуляции поиска и смены видео
function searchAnime() {
    const query = document.getElementById('searchInput').value;
    const player = document.getElementById('animePlayer');
    const title = document.getElementById('animeTitle');

    if (query.trim() === "") {
        alert("Введите название аниме!");
        return;
    }

    // В реальности здесь делается запрос к API, 
    // но для простоты мы используем поиск Kodik через URL
    // Это автоматически найдет аниме в базе плеера
    player.src = "https://kodik.info" + encodeURIComponent(query);
    title.innerText = "Результаты поиска: " + query;
}

// Функция "Пропуска опенинга" 
// (Работает как перемотка на 85 секунд вперед)
function skipIntro() {
    const player = document.getElementById('animePlayer');
    // Мы отправляем команду плееру внутри iframe через postMessage
    player.contentWindow.postMessage(JSON.stringify({
        key: 'kodik_player_api',
        value: { action: 'seek', as: 'relative', value: 85 }
    }), '*');
}

// Обработка нажатия Enter в поиске
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchAnime();
    }
});