// Заголовок и контакты
document.getElementById("team-name").textContent = teamData.name;
document.getElementById("team-contacts").textContent = teamData.contacts;

// Статистика
document.getElementById("wins").textContent = teamData.stats.wins;
document.getElementById("tournaments").textContent = teamData.stats.tournaments;

// Игроки — генерируем карточки из массива
const playersContainer = document.getElementById("players-list");
playersContainer.innerHTML = ""; // очистка перед добавлением
teamData.players.forEach(player => {
  const card = document.createElement("div");
  card.className = "player-card";
  card.innerHTML = `
    <h3>${player.nickname}</h3>
    <p>Роль: ${player.role}</p>
    <p>Звание: ${player.rank}</p>
  `;
  playersContainer.appendChild(card);
});
