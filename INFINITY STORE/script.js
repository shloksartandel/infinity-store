const heroGames = [
  {
    n: "Cyberpunk 2077",
    main: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    shots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_3.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_4.jpg"
    ]
  },
  {
    n: "Elden Ring",
    main: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    shots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_3.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_4.jpg"
    ]
  },
  {
    n: "GTA V",
    main: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    shots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/ss_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/ss_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/ss_3.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/ss_4.jpg"
    ]
  }
];

let h = 0;

function renderHero() {
  const g = heroGames[h];
  document.getElementById("heroImg").src = g.main;
  document.getElementById("heroTitle").innerText = g.n;

  const side = document.getElementById("heroSide");
  side.innerHTML = "";
  g.shots.forEach(s => {
    const im = document.createElement("img");
    im.src = s;
    side.appendChild(im);
  });
}

function nextHero() {
  h = (h + 1) % heroGames.length;
  renderHero();
}

function prevHero() {
  h = (h - 1 + heroGames.length) % heroGames.length;
  renderHero();
}

renderHero();

const rows = {
  trending: [
    ["GTA V","https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg"],
    ["RDR2","https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg"],
    ["PUBG","https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg"],
    ["Apex","https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg"]
  ],
  popular: [
    ["God of War","https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg"],
    ["Forza 5","https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg"],
    ["Witcher 3","https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg"],
    ["CS2","https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg"]
  ],
  new: [
    ["Starfield","https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg"],
    ["Hogwarts","https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg"],
    ["Alan Wake 2","https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg"]
  ]
};

for (let key in rows) {
  const box = document.getElementById(key);
  rows[key].forEach(g => {
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML = `<img src="${g[1]}"><p>${g[0]}</p>`;
    box.appendChild(c);
  });
}
