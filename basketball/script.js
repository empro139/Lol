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
   Datos de los equipos
   Los 5 equipos con más historia y campeonatos de la NBA.
   La plantilla es la de la temporada 2025-26 y puede cambiar
   con traspasos y fichajes.
   ========================================================= */
const TEAMS = [
  {
    id: "boston-celtics",
    code: "BOS",
    colors: ["#007A33", "#BA9653"],
    name: "Boston Celtics",
    city: "Boston, Massachusetts",
    conference: "Conferencia Este",
    arena: "TD Garden",
    founded: 1946,
    titles: 18,
    bio: "Fundados en 1946, son el equipo con más campeonatos de la historia de la NBA. Con Bill Russell ganaron 11 títulos en 13 temporadas, incluidos 8 seguidos. Volvieron a dominar en los 80 con Larry Bird, ganaron en 2008 con Pierce, Garnett y Allen, y en 2024 Tatum y Brown les dieron el título número 18.",
    trophies: [
      "18 campeonatos de la NBA (récord)",
      "Títulos: 1957, 1959-1966, 1968, 1969",
      "Títulos: 1974, 1976, 1981, 1984, 1986",
      "Títulos: 2008, 2024",
      "8 campeonatos seguidos (1959-1966), récord de la NBA"
    ],
    roster: [
      { name: "Jayson Tatum", position: "Alero" },
      { name: "Jaylen Brown", position: "Escolta" },
      { name: "Derrick White", position: "Escolta" },
      { name: "Payton Pritchard", position: "Base" },
      { name: "Sam Hauser", position: "Alero" },
      { name: "Neemias Queta", position: "Pívot" }
    ]
  },
  {
    id: "los-angeles-lakers",
    code: "LAL",
    colors: ["#552583", "#FDB927"],
    name: "Los Angeles Lakers",
    city: "Los Ángeles, California",
    conference: "Conferencia Oeste",
    arena: "Crypto.com Arena",
    founded: 1947,
    titles: 17,
    bio: "Nacieron en 1947 como Minneapolis Lakers, donde George Mikan ganó 5 títulos, y se mudaron a Los Ángeles en 1960. Por el equipo pasaron Jerry West, Wilt Chamberlain, el 'Showtime' de Magic Johnson y Kareem, el tridente de Shaquille O'Neal y Kobe Bryant, y LeBron James, que ganó el título de 2020.",
    trophies: [
      "17 campeonatos de la NBA",
      "Minneapolis: 1949, 1950, 1952, 1953, 1954",
      "Los Ángeles: 1972, 1980, 1982, 1985, 1987, 1988",
      "Los Ángeles: 2000, 2001, 2002, 2009, 2010, 2020",
      "Racha récord de 33 victorias seguidas (1971-72)",
      "Copa NBA (2023)"
    ],
    roster: [
      { name: "LeBron James", position: "Alero" },
      { name: "Luka Dončić", position: "Base" },
      { name: "Austin Reaves", position: "Escolta" },
      { name: "Deandre Ayton", position: "Pívot" },
      { name: "Rui Hachimura", position: "Ala-pívot" },
      { name: "Marcus Smart", position: "Base" }
    ]
  },
  {
    id: "golden-state-warriors",
    code: "GSW",
    colors: ["#1D428A", "#FFC72C"],
    name: "Golden State Warriors",
    city: "San Francisco, California",
    conference: "Conferencia Oeste",
    arena: "Chase Center",
    founded: 1946,
    titles: 7,
    bio: "Fundados en 1946 como Philadelphia Warriors, ganaron el primer campeonato de la historia de la liga y con ellos Wilt Chamberlain anotó 100 puntos en un partido. Ya en California, Stephen Curry, Klay Thompson y Draymond Green cambiaron el baloncesto con el tiro de tres y ganaron 4 títulos entre 2015 y 2022.",
    trophies: [
      "7 campeonatos de la NBA",
      "Filadelfia: 1947, 1956",
      "Golden State: 1975, 2015, 2017, 2018, 2022",
      "Mejor balance de la historia: 73-9 (2015-16)"
    ],
    roster: [
      { name: "Stephen Curry", position: "Base" },
      { name: "Jimmy Butler", position: "Alero" },
      { name: "Draymond Green", position: "Ala-pívot" },
      { name: "Brandin Podziemski", position: "Escolta" },
      { name: "Moses Moody", position: "Escolta" },
      { name: "Al Horford", position: "Pívot" }
    ]
  },
  {
    id: "chicago-bulls",
    code: "CHI",
    colors: ["#CE1141", "#000000"],
    name: "Chicago Bulls",
    city: "Chicago, Illinois",
    conference: "Conferencia Este",
    arena: "United Center",
    founded: 1966,
    titles: 6,
    bio: "Fundados en 1966, vivieron su época dorada en los 90 con Michael Jordan, Scottie Pippen y el entrenador Phil Jackson, ganando dos tripletes de campeonatos. En 1995-96, ya con Dennis Rodman, lograron 72 victorias. Nunca han perdido unas Finales de la NBA y en 2011 Derrick Rose fue el MVP más joven de la historia.",
    trophies: [
      "6 campeonatos de la NBA",
      "Primer triplete: 1991, 1992, 1993",
      "Segundo triplete: 1996, 1997, 1998",
      "Ganaron las 6 Finales que jugaron",
      "Temporada de 72 victorias y 10 derrotas (1995-96)"
    ],
    roster: [
      { name: "Josh Giddey", position: "Base" },
      { name: "Matas Buzelis", position: "Alero" },
      { name: "Patrick Williams", position: "Ala-pívot" },
      { name: "Tre Jones", position: "Base" },
      { name: "Jalen Smith", position: "Pívot" }
    ]
  },
  {
    id: "san-antonio-spurs",
    code: "SAS",
    colors: ["#000000", "#C4CED4"],
    name: "San Antonio Spurs",
    city: "San Antonio, Texas",
    conference: "Conferencia Oeste",
    arena: "Frost Bank Center",
    founded: 1967,
    titles: 5,
    bio: "Empezaron en 1967 en la liga ABA y entraron a la NBA en 1976. Con el entrenador Gregg Popovich y Tim Duncan, junto a David Robinson, Tony Parker y Manu Ginóbili, ganaron 5 campeonatos y fueron a playoffs 22 años seguidos. Hoy construyen una nueva era alrededor de Victor Wembanyama.",
    trophies: [
      "5 campeonatos de la NBA",
      "Títulos: 1999, 2003, 2005, 2007, 2014",
      "22 temporadas seguidas en playoffs (1998-2019)",
      "Novatos del Año: Wembanyama (2024) y Castle (2025)"
    ],
    roster: [
      { name: "Victor Wembanyama", position: "Pívot" },
      { name: "De'Aaron Fox", position: "Base" },
      { name: "Stephon Castle", position: "Escolta" },
      { name: "Dylan Harper", position: "Base" },
      { name: "Devin Vassell", position: "Escolta" },
      { name: "Harrison Barnes", position: "Alero" }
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
  "boston-celtics": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Boston_Celtics_NBA_Eastern_Conference_Finals_at_TD_Garden_Boston_Massachusetts.jpg/960px-Boston_Celtics_NBA_Eastern_Conference_Finals_at_TD_Garden_Boston_Massachusetts.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Boston_Celtics_NBA_Eastern_Conference_Finals_at_TD_Garden_Boston_Massachusetts.jpg/1920px-Boston_Celtics_NBA_Eastern_Conference_Finals_at_TD_Garden_Boston_Massachusetts.jpg",
    author: "EgorovaSvetlana",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Boston_Celtics_NBA_Eastern_Conference_Finals_at_TD_Garden_Boston_Massachusetts.jpg",
    position: "50% 50%",
  },
  "los-angeles-lakers": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Staples_Center_Lakers.jpg/960px-Staples_Center_Lakers.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/4/47/Staples_Center_Lakers.jpg",
    author: "Fred from Simi Valley, CA",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Staples_Center_Lakers.jpg",
    position: "50% 50%",
  },
  "golden-state-warriors": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chase_Center_-_Warriors.jpg/960px-Chase_Center_-_Warriors.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chase_Center_-_Warriors.jpg/1920px-Chase_Center_-_Warriors.jpg",
    author: "Christopher Michel",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Chase_Center_-_Warriors.jpg",
    position: "50% 50%",
  },
  "chicago-bulls": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Chicago_Bulls_and_Chicago_Blackhawks_Championship_Banners%2C_United_Center.jpg/960px-Chicago_Bulls_and_Chicago_Blackhawks_Championship_Banners%2C_United_Center.jpg",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Chicago_Bulls_and_Chicago_Blackhawks_Championship_Banners%2C_United_Center.jpg/1920px-Chicago_Bulls_and_Chicago_Blackhawks_Championship_Banners%2C_United_Center.jpg",
    author: "Marit & Toomas Hinnosaar",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Chicago_Bulls_and_Chicago_Blackhawks_Championship_Banners,_United_Center.jpg",
    position: "50% 40%",
  },
  "san-antonio-spurs": {
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/AT%26T_Center_Spurs_Nuggets1.JPG/960px-AT%26T_Center_Spurs_Nuggets1.JPG",
    full: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/AT%26T_Center_Spurs_Nuggets1.JPG/1920px-AT%26T_Center_Spurs_Nuggets1.JPG",
    author: "Zereshk",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:AT%26T_Center_Spurs_Nuggets1.JPG",
    position: "50% 50%",
  },
};

/* =========================================================
   Estado de la aplicación
   ========================================================= */
const state = {
  view: "jugadores", // "jugadores" o "equipos"
  search: "",
  sort: "default"
};

// Devuelve los jugadores o los equipos según la pestaña abierta
function getAllItems() {
  return state.view === "equipos" ? [...TEAMS] : [...DEFAULT_PLAYERS];
}

// Puntuación para ordenar por "más trofeos"
function trophyScore(item) {
  return item.titles !== undefined ? item.titles : item.trophies.length;
}

/* =========================================================
   Referencias al DOM
   ========================================================= */
const grid = document.getElementById("playersGrid");
const template = document.getElementById("playerCardTemplate");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const tabs = document.querySelectorAll(".tab");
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

  const initials = card.querySelector(".card__initials");
  initials.textContent = player.code || getInitials(player.name);
  if (player.colors) {
    // Escudo con los colores del equipo cuando no hay foto
    placeholder.style.background = `linear-gradient(135deg, ${player.colors[0]}, #14161b)`;
    initials.style.background = player.colors[1];
    initials.style.color = player.colors[0];
    initials.classList.add("card__initials--team");
  }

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
  const isTeam = Boolean(player.roster);
  const meta = isTeam
    ? [player.city, player.conference, player.arena]
    : [player.position, player.team];
  card.querySelector(".card__meta").textContent = meta.filter(Boolean).join(" · ");
  card.querySelector(".card__bio").textContent = player.bio;

  // Plantilla actual (solo equipos)
  if (isTeam) {
    const rosterSection = card.querySelector(".card__roster-section");
    const rosterList = card.querySelector(".card__roster");
    rosterSection.classList.remove("hidden");
    player.roster.forEach((member) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "card__roster-name";
      name.textContent = member.name;
      const pos = document.createElement("span");
      pos.className = "card__roster-pos";
      pos.textContent = member.position;
      li.append(name, pos);
      rosterList.appendChild(li);
    });
  }

  // Trofeos
  const list = card.querySelector(".card__trophies");
  card.querySelector(".card__trophies-title").textContent = isTeam ? "Campeonatos" : "Trofeos";
  card.querySelector(".card__count").textContent = trophyScore(player);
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
  let players = getAllItems();

  if (query) {
    players = players.filter((p) => {
      const roster = p.roster ? p.roster.map((m) => m.name).join(" ") : "";
      const text = [p.name, p.team, p.position, p.city, p.conference, p.arena, roster]
        .filter(Boolean)
        .join(" ");
      return normalize(text).includes(query);
    });
  }

  if (state.sort === "name") {
    players.sort((a, b) => a.name.localeCompare(b.name, "es"));
  } else if (state.sort === "trophies") {
    players.sort((a, b) => trophyScore(b) - trophyScore(a));
  }

  return players;
}

function updateStats() {
  const all = getAllItems();
  const isTeams = state.view === "equipos";
  document.getElementById("statPlayers").textContent = all.length;
  document.getElementById("statPlayersLabel").textContent = isTeams ? "Equipos" : "Jugadores";
  document.getElementById("statTrophies").textContent = all.reduce(
    (sum, p) => sum + trophyScore(p),
    0
  );
  document.getElementById("statTrophiesLabel").textContent = isTeams
    ? "Campeonatos NBA"
    : "Trofeos listados";
}

function render() {
  const players = getVisiblePlayers();
  const fragment = document.createDocumentFragment();
  players.forEach((player) => fragment.appendChild(createCard(player)));
  grid.replaceChildren(fragment);
  emptyMessage.textContent =
    state.view === "equipos" ? "No se encontraron equipos." : "No se encontraron jugadores.";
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

/* =========================================================
   Pestañas: mejores jugadores / equipos
   Cada pestaña tiene su propio enlace (#jugadores y #equipos)
   ========================================================= */
function setView(view) {
  state.view = view === "equipos" ? "equipos" : "jugadores";
  state.search = "";
  searchInput.value = "";
  searchInput.placeholder =
    state.view === "equipos"
      ? "Buscar equipo, ciudad o jugador..."
      : "Buscar jugador, equipo o posición...";
  tabs.forEach((tab) => {
    const active = tab.dataset.view === state.view;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active);
  });
  render();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    try {
      history.replaceState(null, "", `#${tab.dataset.view}`);
    } catch {
      // Algunos editores en línea no dejan cambiar la dirección
    }
    setView(tab.dataset.view);
  });
});

window.addEventListener("hashchange", () => setView(location.hash.slice(1)));

setView(location.hash.slice(1));
