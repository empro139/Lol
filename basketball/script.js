"use strict";

/* =========================================================
   Datos base de jugadores
   ========================================================= */
const DEFAULT_PLAYERS = [
  {
    id: "michael-jordan",
    name: "Michael Jordan",
    position: "Escolta",
    team: "Chicago Bulls, Washington Wizards",
    bio: "Nacido en 1963 en Brooklyn, Nueva York. Tras su etapa universitaria en North Carolina, fue elegido por los Chicago Bulls en 1984. Con su capacidad anotadora y su mentalidad competitiva lideró dos tripletes de campeonatos y es considerado por muchos el mejor jugador de la historia.",
    trophies: [
      "6 veces campeón de la NBA",
      "6 veces MVP de las Finales",
      "5 veces MVP de la temporada",
      "10 títulos de máximo anotador",
      "Defensor del Año (1988)",
      "Novato del Año (1985)",
      "2 medallas de oro olímpicas (1984, 1992)"
    ]
  },
  {
    id: "lebron-james",
    name: "LeBron James",
    position: "Alero",
    team: "Cleveland Cavaliers, Miami Heat, Los Angeles Lakers",
    bio: "Nacido en 1984 en Akron, Ohio. Llegó a la NBA directamente desde el instituto como primera elección del draft de 2003. Jugador completo capaz de dominar en cualquier posición, superó a Kareem Abdul-Jabbar como máximo anotador de la historia de la NBA en 2023.",
    trophies: [
      "4 veces campeón de la NBA",
      "4 veces MVP de las Finales",
      "4 veces MVP de la temporada",
      "Novato del Año (2004)",
      "Máximo anotador histórico de la NBA",
      "3 medallas de oro olímpicas (2008, 2012, 2024)"
    ]
  },
  {
    id: "kobe-bryant",
    name: "Kobe Bryant",
    position: "Escolta",
    team: "Los Angeles Lakers",
    bio: "Nacido en 1978 en Filadelfia y fallecido en 2020. Jugó sus 20 temporadas con los Lakers, con quienes ganó cinco anillos. Conocido por su 'Mamba Mentality', anotó 81 puntos en un partido en 2006, la segunda mayor cifra de la historia de la liga.",
    trophies: [
      "5 veces campeón de la NBA",
      "2 veces MVP de las Finales",
      "MVP de la temporada (2008)",
      "18 veces All-Star",
      "2 medallas de oro olímpicas (2008, 2012)"
    ]
  },
  {
    id: "stephen-curry",
    name: "Stephen Curry",
    position: "Base",
    team: "Golden State Warriors",
    bio: "Nacido en 1988 en Akron, Ohio, e hijo del exjugador Dell Curry. Elegido por los Warriors en 2009, revolucionó el juego con su tiro de tres puntos desde distancias enormes. Es el líder histórico en triples anotados de la NBA.",
    trophies: [
      "4 veces campeón de la NBA",
      "MVP de las Finales (2022)",
      "2 veces MVP de la temporada (2015, 2016)",
      "Primer MVP unánime de la historia (2016)",
      "Líder histórico en triples de la NBA",
      "Medalla de oro olímpica (2024)"
    ]
  },
  {
    id: "magic-johnson",
    name: "Magic Johnson",
    position: "Base",
    team: "Los Angeles Lakers",
    bio: "Nacido en 1959 en Lansing, Michigan. Base de 2,06 m con una visión de juego excepcional, fue la pieza central de los Lakers del 'Showtime' en los años 80. Su rivalidad con Larry Bird ayudó a popularizar la NBA en todo el mundo.",
    trophies: [
      "5 veces campeón de la NBA",
      "3 veces MVP de las Finales",
      "3 veces MVP de la temporada",
      "12 veces All-Star",
      "Medalla de oro olímpica (1992)"
    ]
  },
  {
    id: "larry-bird",
    name: "Larry Bird",
    position: "Alero",
    team: "Boston Celtics",
    bio: "Nacido en 1956 en West Baden Springs, Indiana. Uno de los mejores tiradores y pasadores de su época, lideró a los Boston Celtics a tres campeonatos en los años 80. Tras retirarse fue entrenador y directivo de los Indiana Pacers.",
    trophies: [
      "3 veces campeón de la NBA",
      "2 veces MVP de las Finales",
      "3 veces MVP de la temporada (consecutivos)",
      "Novato del Año (1980)",
      "12 veces All-Star",
      "Medalla de oro olímpica (1992)"
    ]
  },
  {
    id: "kareem-abdul-jabbar",
    name: "Kareem Abdul-Jabbar",
    position: "Pívot",
    team: "Milwaukee Bucks, Los Angeles Lakers",
    bio: "Nacido en 1947 en Nueva York. Dominó la liga durante dos décadas gracias a su imparable 'skyhook'. Fue el máximo anotador histórico de la NBA durante casi 39 años y sigue teniendo el récord de premios MVP de temporada regular.",
    trophies: [
      "6 veces campeón de la NBA",
      "2 veces MVP de las Finales",
      "6 veces MVP de la temporada (récord)",
      "Novato del Año (1970)",
      "19 veces All-Star"
    ]
  },
  {
    id: "tim-duncan",
    name: "Tim Duncan",
    position: "Ala-pívot",
    team: "San Antonio Spurs",
    bio: "Nacido en 1976 en las Islas Vírgenes de Estados Unidos. Conocido como 'The Big Fundamental' por su juego sobrio y eficaz, pasó toda su carrera en los San Antonio Spurs, con quienes ganó cinco títulos en tres décadas distintas.",
    trophies: [
      "5 veces campeón de la NBA",
      "3 veces MVP de las Finales",
      "2 veces MVP de la temporada",
      "Novato del Año (1998)",
      "15 veces All-Star"
    ]
  }
];

/* =========================================================
   Fotos de los jugadores
   Fotos con licencia libre de Wikimedia Commons.
   - thumb: versión ligera que se muestra en la casilla
   - full:  versión grande que se abre al tocar la foto
   La licencia pide dar crédito al autor, por eso cada foto
   muestra su autor y licencia.
   ========================================================= */
const PHOTOS = {
  "michael-jordan": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Michael_Jordan_-_1984_%281%29.jpg/960px-Michael_Jordan_-_1984_%281%29.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Michael_Jordan_-_1984_%281%29.jpg/3840px-Michael_Jordan_-_1984_%281%29.jpg",
    author: "Carmine Galasso (The Record)",
    license: "Dominio público",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Michael_Jordan_-_1984_(1).jpg",
    source: "https://commons.wikimedia.org/wiki/File:Michael_Jordan_-_1984_(1).jpg",
    position: "50% 20%",
  },
  "lebron-james": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/LeBron_James_%2832264991443%29_%28cropped%29.jpg/960px-LeBron_James_%2832264991443%29_%28cropped%29.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/LeBron_James_%2832264991443%29_%28cropped%29.jpg/1920px-LeBron_James_%2832264991443%29_%28cropped%29.jpg",
    author: "Ian D'Andrea",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:LeBron_James_(32264991443)_(cropped).jpg",
    position: "50% 20%",
  },
  "kobe-bryant": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kobe_Bryant_7144_adjusted.jpg/960px-Kobe_Bryant_7144_adjusted.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kobe_Bryant_7144_adjusted.jpg/1920px-Kobe_Bryant_7144_adjusted.jpg",
    author: "Sgt. Joseph A. Lee",
    license: "Dominio público",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Kobe_Bryant_7144_adjusted.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Kobe_Bryant_7144_adjusted.jpg",
    position: "50% 20%",
  },
  "stephen-curry": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Steph_Curry_%2851913995407%29.jpg/960px-Steph_Curry_%2851913995407%29.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Steph_Curry_%2851913995407%29.jpg/3840px-Steph_Curry_%2851913995407%29.jpg",
    author: "Erik Drost",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Steph_Curry_(51913995407).jpg",
    position: "50% 20%",
  },
  "magic-johnson": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Magic_Johnson_and_Sam_Bowie%2C_1985.jpg/960px-Magic_Johnson_and_Sam_Bowie%2C_1985.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Magic_Johnson_and_Sam_Bowie%2C_1985.jpg/1920px-Magic_Johnson_and_Sam_Bowie%2C_1985.jpg",
    author: "Lori Shepler, Los Angeles Times",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Magic_Johnson_and_Sam_Bowie,_1985.jpg",
    position: "50% 25%",
  },
  "larry-bird": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Larry_Bird_Lipofsky_%28high_quality%29.jpg/960px-Larry_Bird_Lipofsky_%28high_quality%29.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Larry_Bird_Lipofsky_%28high_quality%29.jpg/1920px-Larry_Bird_Lipofsky_%28high_quality%29.jpg",
    author: "Steve Lipofsky (Basketballphoto.com)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Larry_Bird_Lipofsky_(high_quality).jpg",
    position: "50% 25%",
  },
  "kareem-abdul-jabbar": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Kareem-Abdul-Jabbar_Lipofsky_%28HQ%29.jpg/960px-Kareem-Abdul-Jabbar_Lipofsky_%28HQ%29.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Kareem-Abdul-Jabbar_Lipofsky_%28HQ%29.jpg/1920px-Kareem-Abdul-Jabbar_Lipofsky_%28HQ%29.jpg",
    author: "Steve Lipofsky (Basketballphoto.com)",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Kareem-Abdul-Jabbar_Lipofsky_(HQ).jpg",
    position: "50% 25%",
  },
  "tim-duncan": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Tim_Duncan.jpg/960px-Tim_Duncan.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Tim_Duncan.jpg/1280px-Tim_Duncan.jpg",
    author: "Keith Allison",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Tim_Duncan.jpg",
    position: "50% 20%",
  },
};

/* =========================================================
   Estado de la aplicación
   ========================================================= */
const state = {
  search: "",
  sort: "default"
};

function getAllPlayers() {
  return [...DEFAULT_PLAYERS];
}

/* =========================================================
   Referencias al DOM
   ========================================================= */
const grid = document.getElementById("playersGrid");
const template = document.getElementById("playerCardTemplate");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const viewer = document.getElementById("photoViewer");
const viewerImg = document.getElementById("viewerImg");
const viewerCaption = document.getElementById("viewerCaption");

/* =========================================================
   Utilidades
   ========================================================= */
function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function creditNode(photo) {
  const wrap = document.createElement("span");
  wrap.append("Foto: ");
  const author = document.createElement("a");
  author.href = photo.source;
  author.target = "_blank";
  author.rel = "noopener";
  author.textContent = photo.author;
  const license = document.createElement("a");
  license.href = photo.licenseUrl;
  license.target = "_blank";
  license.rel = "noopener";
  license.textContent = photo.license;
  wrap.append(author, " · ", license);
  return wrap;
}

/* =========================================================
   Visor de fotos en grande
   ========================================================= */
function openViewer(player) {
  const photo = PHOTOS[player.id];
  if (!photo) return;
  viewerImg.src = photo.full;
  viewerImg.alt = `Foto de ${player.name}`;
  viewerCaption.replaceChildren(
    Object.assign(document.createElement("strong"), { textContent: player.name }),
    " ",
    creditNode(photo)
  );
  viewer.showModal();
}

viewer.addEventListener("click", (event) => {
  // Cierra al tocar fuera de la foto
  if (event.target === viewer || event.target.closest(".viewer__close")) viewer.close();
});
viewer.addEventListener("close", () => viewerImg.removeAttribute("src"));

/* =========================================================
   Creación de casillas
   ========================================================= */
function createCard(player) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.id = player.id;

  // Imagen
  const img = card.querySelector(".card__img");
  const placeholder = card.querySelector(".card__placeholder");
  const zoom = card.querySelector(".card__zoom");
  const credit = card.querySelector(".card__credit");
  const photo = PHOTOS[player.id];

  card.querySelector(".card__initials").textContent = getInitials(player.name);

  if (photo) {
    img.onerror = function () {
      img.classList.add("hidden");
      placeholder.classList.remove("hidden");
      zoom.classList.add("hidden");
      credit.classList.add("hidden");
    };
    img.src = photo.thumb;
    img.alt = `Foto de ${player.name}`;
    img.style.objectPosition = photo.position || "50% 25%";
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    zoom.classList.remove("hidden");
    zoom.setAttribute("aria-label", `Ver foto de ${player.name} en HD`);
    zoom.addEventListener("click", () => openViewer(player));
    credit.replaceChildren(creditNode(photo));
    credit.classList.remove("hidden");
  }

  // Texto
  card.querySelector(".card__name").textContent = player.name;
  card.querySelector(".card__meta").textContent = [player.position, player.team]
    .filter(Boolean)
    .join(" · ");
  card.querySelector(".card__bio").textContent = player.bio;

  // Trofeos
  const list = card.querySelector(".card__trophies");
  card.querySelector(".card__count").textContent = player.trophies.length;
  if (player.trophies.length === 0) {
    const li = document.createElement("li");
    li.className = "is-empty";
    li.textContent = "Sin trofeos registrados";
    list.appendChild(li);
  } else {
    player.trophies.forEach((trophy) => {
      const li = document.createElement("li");
      li.textContent = trophy;
      list.appendChild(li);
    });
  }

  return card;
}

/* =========================================================
   Renderizado de la interfaz
   ========================================================= */
function getVisiblePlayers() {
  const query = normalize(state.search.trim());
  let players = getAllPlayers();

  if (query) {
    players = players.filter((p) =>
      normalize(`${p.name} ${p.team} ${p.position}`).includes(query)
    );
  }

  if (state.sort === "name") {
    players.sort((a, b) => a.name.localeCompare(b.name, "es"));
  } else if (state.sort === "trophies") {
    players.sort((a, b) => b.trophies.length - a.trophies.length);
  }

  return players;
}

function updateStats() {
  const all = getAllPlayers();
  document.getElementById("statPlayers").textContent = all.length;
  document.getElementById("statTrophies").textContent = all.reduce(
    (sum, p) => sum + p.trophies.length,
    0
  );
}

function render() {
  const players = getVisiblePlayers();
  const fragment = document.createDocumentFragment();
  players.forEach((player) => fragment.appendChild(createCard(player)));
  grid.replaceChildren(fragment);
  emptyMessage.classList.toggle("hidden", players.length > 0);
  updateStats();
}

/* =========================================================
   Eventos
   ========================================================= */
searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

render();
