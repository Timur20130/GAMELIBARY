const games = [
    {
      name: "Minecraft",
      genre: "Sandbox",
      rating: "4.6",
      icon: "⬛",
      badge: "Best seller",
      description: "Огромный песочничный мир, строительство, выживание и бесконечные сценарии для творчества.",
    },
    {
      name: "GTA San Andreas",
      genre: "Action",
      rating: "4.5",
      icon: "🚗",
      badge: "Classic",
      description: "Легендарная открытая карта, миссии, машины и свобода исследования.",
    },
    {
      name: "Standoff 2",
      genre: "Shooter",
      rating: "4.4",
      icon: "🔫",
      badge: "Competitive",
      description: "Динамичный мобильный шутер с матчами, скинами и соревновательной сценой.",
    },
    {
      name: "PUBG Mobile",
      genre: "Shooter",
      rating: "4.3",
      icon: "🪂",
      badge: "Battle royale",
      description: "Большие карты, выживание до последнего игрока и напряжённые перестрелки.",
    },
    {
      name: "Call of Duty Mobile",
      genre: "Shooter",
      rating: "4.5",
      icon: "🎯",
      badge: "Elite",
      description: "Быстрый FPS с режимами battle royale и мультиплеера.",
    },
    {
      name: "Free Fire",
      genre: "Shooter",
      rating: "4.2",
      icon: "🔥",
      badge: "Popular",
      description: "Быстрые матчи, простое управление и огромная аудитория.",
    },
    {
      name: "Roblox",
      genre: "Sandbox",
      rating: "4.4",
      icon: "🧩",
      badge: "Platform",
      description: "Платформа с тысячами пользовательских режимов и мирами от игроков.",
    },
    {
      name: "Brawl Stars",
      genre: "Action",
      rating: "4.5",
      icon: "💥",
      badge: "Team play",
      description: "Короткие динамичные бои, персонажи и понятный темп игры.",
    },
    {
      name: "Clash Royale",
      genre: "Strategy",
      rating: "4.3",
      icon: "👑",
      badge: "Strategy",
      description: "Карточные сражения в реальном времени и быстрые тактические матчи.",
    },
    {
      name: "Clash of Clans",
      genre: "Strategy",
      rating: "4.4",
      icon: "🏰",
      badge: "Builder",
      description: "Строительство базы, кланы и стратегическое развитие деревни.",
    },
    {
      name: "Asphalt 9",
      genre: "Racing",
      rating: "4.4",
      icon: "🏎️",
      badge: "Racing",
      description: "Аркадные гонки, эффектные трюки и яркая визуальная подача.",
    },
    {
      name: "Real Racing 3",
      genre: "Racing",
      rating: "4.4",
      icon: "🏁",
      badge: "Simcade",
      description: "Более реалистичные гонки с машинами, трассами и карьерой.",
    },
    {
      name: "Need for Speed No Limits",
      genre: "Racing",
      rating: "4.2",
      icon: "⚡",
      badge: "Street",
      description: "Уличные гонки, тюнинг и быстрая аркадная подача.",
    },
    {
      name: "Subway Surfers",
      genre: "Arcade",
      rating: "4.6",
      icon: "🛹",
      badge: "Endless run",
      description: "Бесконечный раннер с яркой подачей и простым управлением.",
    },
    {
      name: "Temple Run 2",
      genre: "Arcade",
      rating: "4.4",
      icon: "🏃",
      badge: "Endless run",
      description: "Погоня, уклонения и бесконечный темп для коротких сессий.",
    },
    {
      name: "Among Us",
      genre: "Arcade",
      rating: "4.3",
      icon: "👨‍🚀",
      badge: "Party",
      description: "Социальная игра на вычисление предателя и командную логику.",
    },
    {
      name: "Genshin Impact",
      genre: "RPG",
      rating: "4.5",
      icon: "✨",
      badge: "Open world",
      description: "Открытый мир, исследование, персонажи и большой контент.",
    },
    {
      name: "Honkai Impact 3rd",
      genre: "RPG",
      rating: "4.4",
      icon: "⚔️",
      badge: "Anime",
      description: "Экшен-RPG с эффектной боевой системой и аниме-стилистикой.",
    },
    {
      name: "Terraria",
      genre: "Sandbox",
      rating: "4.6",
      icon: "🌱",
      badge: "Craft",
      description: "2D-песочница с исследованием, боссами и большим количеством контента.",
    },
    {
      name: "Shadow Fight 2",
      genre: "Action",
      rating: "4.5",
      icon: "🥋",
      badge: "Fighting",
      description: "Файтинг с прокачкой, оружием и узнаваемой атмосферой.",
    },
    {
      name: "Shadow Fight 3",
      genre: "Action",
      rating: "4.3",
      icon: "🛡️",
      badge: "Fighting",
      description: "Продолжение серии с более современной подачей и анимацией.",
    },
    {
      name: "Modern Combat 5",
      genre: "Shooter",
      rating: "4.2",
      icon: "🎖️",
      badge: "FPS",
      description: "Мобильный шутер с кампаниями и мультиплеерными боями.",
    },
    {
      name: "Critical Ops",
      genre: "Shooter",
      rating: "4.4",
      icon: "🔍",
      badge: "Tactical",
      description: "Тактический шутер с упором на реакцию и командную игру.",
    },
    {
      name: "Pixel Gun 3D",
      genre: "Shooter",
      rating: "4.4",
      icon: "🧱",
      badge: "Pixel",
      description: "Пиксельный шутер с большим количеством режимов и оружия.",
    },
    {
      name: "Dead Trigger 2",
      genre: "Shooter",
      rating: "4.3",
      icon: "🧟",
      badge: "Zombie",
      description: "Шутер про зомби с большим количеством миссий и оружия.",
    },
    {
      name: "Gangstar Vegas",
      genre: "Action",
      rating: "4.3",
      icon: "🌆",
      badge: "Open world",
      description: "Городской экшен с миссиями, машинами и открытым миром.",
    },
    {
      name: "Payback 2",
      genre: "Action",
      rating: "4.2",
      icon: "💣",
      badge: "Chaos",
      description: "Аркадный экшен с гонками, перестрелками и безумием на карте.",
    },
    {
      name: "Hill Climb Racing",
      genre: "Racing",
      rating: "4.5",
      icon: "⛰️",
      badge: "Physics",
      description: "Физическая аркада с машиной, горками и бесконечными уровнями.",
    },
    {
      name: "Vector",
      genre: "Action",
      rating: "4.4",
      icon: "🏃‍♂️",
      badge: "Parkour",
      description: "Паркурный раннер с резким темпом и стильной подачей.",
    },
    {
      name: "Alto's Odyssey",
      genre: "Arcade",
      rating: "4.7",
      icon: "🏜️",
      badge: "Relax",
      description: "Красивый медитативный раннер с плавной анимацией и атмосферой.",
    },
    {
      name: "eFootball",
      genre: "Sports",
      rating: "4.1",
      icon: "⚽",
      badge: "Sports",
      description: "Мобильный футбольный симулятор с матчами и командными составами.",
    },
    {
      name: "FIFA Mobile",
      genre: "Sports",
      rating: "4.2",
      icon: "🏆",
      badge: "Sports",
      description: "Футбольная игра с карьерой, турнирами и карточной системой.",
    },
    {
      name: "Real Steel",
      genre: "Action",
      rating: "4.4",
      icon: "🤖",
      badge: "Robots",
      description: "Динамичные бои роботов, прокачка и яркий аркадный стиль.",
    },
    {
      name: "N.O.V.A. Legacy",
      genre: "Shooter",
      rating: "4.2",
      icon: "🚀",
      badge: "Sci-Fi",
      description: "Сай-фай шутер с кампанией, оружием и космической атмосферой.",
    },
    {
      name: "Blox Fruits",
      genre: "RPG",
      rating: "4.4",
      icon: "🍎",
      badge: "Adventure",
      description: "Популярная приключенческая игра с прокачкой и исследованием.",
    },
    {
      name: "Dead Cells",
      genre: "Action",
      rating: "4.7",
      icon: "🩸",
      badge: "Rogue-lite",
      description: "Сильный action-platformer с высокой сложностью и отличным дизайном.",
    },
    {
      name: "Monument Valley",
      genre: "Puzzle",
      rating: "4.8",
      icon: "🧠",
      badge: "Puzzle",
      description: "Красивая головоломка с невозможной архитектурой и атмосферой.",
    },
    {
      name: "Plants vs Zombies 2",
      genre: "Strategy",
      rating: "4.4",
      icon: "🌻",
      badge: "Defense",
      description: "Классическая защита башни с растениями и зомби.",
    },
    {
      name: "The Sims Mobile",
      genre: "Simulation",
      rating: "4.1",
      icon: "🏠",
      badge: "Sim",
      description: "Симулятор жизни, персонажи, дома и развитие истории.",
    },
    {
      name: "Stardew Valley",
      genre: "Simulation",
      rating: "4.8",
      icon: "🌾",
      badge: "Cozy",
      description: "Ферма, шахты, отношения и спокойный игровой цикл.",
    }
  ];
  
  const genreColors = {
    Action: ["#ff7a59", "#ff4d8d"],
    Shooter: ["#6b7cff", "#2fd6c8"],
    Racing: ["#ffd166", "#ff7a59"],
    Sandbox: ["#7c5cff", "#2fd6c8"],
    Strategy: ["#5bd38a", "#3c8dff"],
    RPG: ["#c86bff", "#6b7cff"],
    Arcade: ["#ff8fc3", "#7c5cff"],
    Sports: ["#2fd6c8", "#5bd38a"],
    Puzzle: ["#ffd166", "#c86bff"],
    Simulation: ["#6b7cff", "#ff8fc3"]
  };
  
  const state = {
    query: "",
    genre: "all",
    sort: "popular",
    favoritesOnly: false,
    favorites: JSON.parse(localStorage.getItem("gamevault-favorites") || "[]")
  };
  
  const grid = document.getElementById("gamesGrid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const resultText = document.getElementById("resultText");
  const gamesCount = document.getElementById("gamesCount");
  const favCount = document.getElementById("favCount");
  const favoritesOnlyBtn = document.getElementById("favoritesOnly");
  const resetFiltersBtn = document.getElementById("resetFilters");
  const chips = [...document.querySelectorAll(".chip")];
  
  const modal = document.getElementById("modal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalGenre = document.getElementById("modalGenre");
  const modalRating = document.getElementById("modalRating");
  const modalDescription = document.getElementById("modalDescription");
  const modalPlayLink = document.getElementById("modalPlayLink");
  const modalFavBtn = document.getElementById("modalFavBtn");
  const modalCover = document.getElementById("modalCover");
  const modalBadge = document.getElementById("modalBadge");
  
  const featuredTitle = document.getElementById("featuredTitle");
  const featuredText = document.getElementById("featuredText");
  const featuredGenre = document.getElementById("featuredGenre");
  const featuredRating = document.getElementById("featuredRating");
  const featuredVisual = document.getElementById("featuredVisual");
  
  let currentModalGame = null;
  
  function playLinkFor(gameName) {
    return `https://play.google.com/store/search?q=${encodeURIComponent(gameName)}&c=apps`;
  }
  
  function saveFavorites() {
    localStorage.setItem("gamevault-favorites", JSON.stringify(state.favorites));
  }
  
  function isFavorite(name) {
    return state.favorites.includes(name);
  }
  
  function toggleFavorite(name) {
    if (isFavorite(name)) {
      state.favorites = state.favorites.filter(item => item !== name);
    } else {
      state.favorites.push(name);
    }
    saveFavorites();
    render();
    syncModalFav();
  }
  
  function getFilteredGames() {
    let list = [...games];
  
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter(game =>
        game.name.toLowerCase().includes(q) ||
        game.genre.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q)
      );
    }
  
    if (state.genre !== "all") {
      list = list.filter(game => game.genre === state.genre);
    }
  
    if (state.favoritesOnly) {
      list = list.filter(game => isFavorite(game.name));
    }
  
    switch (state.sort) {
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "genre":
        list.sort((a, b) => a.genre.localeCompare(b.genre) || b.rating.localeCompare(a.rating));
        break;
      case "rating":
        list.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      default:
        list.sort((a, b) => Number(b.rating) - Number(a.rating));
    }
  
    return list;
  }
  
  function makeCard(game) {
    const [c1, c2] = genreColors[game.genre] || ["#7c5cff", "#2fd6c8"];
    const favorite = isFavorite(game.name);
  
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="card-cover" style="background: linear-gradient(135deg, ${c1}, ${c2});">
        <span class="badge">${game.badge}</span>
        <span class="icon">${game.icon}</span>
      </div>
      <div class="game-body">
        <h3 class="game-title">${game.name}</h3>
        <div class="card-meta">
          <span class="rating">★ ${game.rating}</span>
          <span class="platform">Google Play</span>
        </div>
        <p class="card-desc">${game.description}</p>
        <div class="badge-row">
          <span class="small-badge">${game.genre}</span>
          <span class="small-badge">${favorite ? "В избранном" : "Просмотр"}</span>
        </div>
        <div class="card-actions">
          <a class="primary-btn" href="${playLinkFor(game.name)}" target="_blank" rel="noopener noreferrer">Google Play</a>
          <button class="card-btn fav ${favorite ? "active" : ""}" data-fav="${game.name}" aria-label="Добавить в избранное">❤</button>
        </div>
      </div>
    `;
  
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button")) return;
      openModal(game);
    });
  
    card.querySelector("[data-fav]").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(game.name);
    });
  
    return card;
  }
  
  function renderFeatured(game) {
    const [c1, c2] = genreColors[game.genre] || ["#7c5cff", "#2fd6c8"];
    featuredTitle.textContent = game.name;
    featuredText.textContent = game.description;
    featuredGenre.textContent = game.genre;
    featuredRating.textContent = `★ ${game.rating}`;
    featuredVisual.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
    featuredVisual.innerHTML = `
      <div style="
        position:absolute;
        inset:0;
        display:flex;
        align-items:flex-end;
        justify-content:flex-end;
        padding:22px;
        font-size:4rem;
        opacity:0.95;
        text-shadow:0 18px 34px rgba(0,0,0,0.35);
      ">${game.icon}</div>
    `;
  }
  
  function render() {
    const list = getFilteredGames();
    grid.innerHTML = "";
  
    gamesCount.textContent = games.length;
    favCount.textContent = state.favorites.length;
    resultText.textContent = `${list.length} из ${games.length} игр показано`;
  
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Ничего не найдено. Измени поиск, жанр или отключи режим избранного.</div>`;
      return;
    }
  
    list.forEach(game => grid.appendChild(makeCard(game)));
    renderFeatured(list[0]);
  }
  
  function setActiveChip(genre) {
    chips.forEach(chip => chip.classList.toggle("active", chip.dataset.genre === genre));
  }
  
  function openModal(game) {
    currentModalGame = game;
    const [c1, c2] = genreColors[game.genre] || ["#7c5cff", "#2fd6c8"];
  
    modalCover.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
    modalCover.innerHTML = `
      <div style="
        position:absolute;
        inset:0;
        display:flex;
        align-items:flex-end;
        justify-content:flex-end;
        padding:30px;
        font-size:6rem;
        opacity:0.96;
      ">${game.icon}</div>
    `;
  
    modalTitle.textContent = game.name;
    modalGenre.textContent = `${game.genre} • Google Play`;
    modalRating.textContent = game.rating;
    modalDescription.textContent = game.description;
    modalPlayLink.href = playLinkFor(game.name);
    modalBadge.textContent = game.badge;
    syncModalFav();
  
    modal.classList.add("open");
  }
  
  function syncModalFav() {
    if (!currentModalGame) return;
    const fav = isFavorite(currentModalGame.name);
    modalFavBtn.textContent = fav ? "Убрать из избранного" : "В избранное";
  }
  
  function closeModal() {
    modal.classList.remove("open");
    currentModalGame = null;
  }
  
  search.addEventListener("input", () => {
    state.query = search.value.trim();
    render();
  });
  
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    render();
  });
  
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      state.genre = chip.dataset.genre;
      setActiveChip(state.genre);
      render();
    });
  });
  
  favoritesOnlyBtn.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    favoritesOnlyBtn.classList.toggle("active", state.favoritesOnly);
    favoritesOnlyBtn.textContent = state.favoritesOnly ? "Показаны только избранные" : "Показать только избранное";
    render();
  });
  
  resetFiltersBtn.addEventListener("click", () => {
    state.query = "";
    state.genre = "all";
    state.sort = "popular";
    state.favoritesOnly = false;
  
    search.value = "";
    sort.value = "popular";
    favoritesOnlyBtn.classList.remove("active");
    favoritesOnlyBtn.textContent = "Показать только избранное";
    setActiveChip("all");
    render();
  });
  
  closeModalBtn.addEventListener("click", closeModal);
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  
  modalFavBtn.addEventListener("click", () => {
    if (!currentModalGame) return;
    toggleFavorite(currentModalGame.name);
  });
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  
  setActiveChip("all");
  render();