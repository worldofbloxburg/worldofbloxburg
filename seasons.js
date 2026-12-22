// Edit SEASONS to update this page. Newest season goes first.
// CAST comes from content.js, so you only change the Season 2 queens there.
const SEASONS = [
  {
    title: "Season 2",
    status: "Re-launching on January 14th 2027",
    winner: null,
    cast: CAST,
    episodes: [] // for example { title: "Episode 1: Name", link: "https://..." }
  },
  {
    title: "Season 1",
    status: "Complete",
    winner: {
      name: "Kimmy NOWhh",
      image: "images/kimmy.png",
      story: "Kimmy NOWhh won Season 1 due to her growth during the competition. Her very close competitor, Anita Margarita, was a very fierce contender for the crown, but Kimmy snatched it in the last few moments!",
      statement: [
        "Winning Bloxburg's Drag Race Season 1 was honestly one of the most fun and exciting experiences I’ve ever had.",
        "If you’ve ever wanted to show Bloxburg what you can really do, this is your moment. If you bring your charisma, uniqueness, nerves and talents, and you might be the next one to snatch the crown."
      ]
    },
    cast: [
      { name: "Anita Margarita", place: "Runner Up", image: "images/anita.png" },
      { name: "Galatea Genesis", place: "3rd Place", image: "images/galatea.png" },
      { name: "Anora Rouge", place: "4th Place (ORIG: 5th)", image: "images/anora.png" },
      { name: "Domvi", place: "5th Place", image: "images/domvi.png" },
      { name: "Coke Lipa", place: "6th Place", image: "images/coke.png" }
    ],
    episodes: []
  }
];

// Shows a plain shape until the picture file exists
function addPicture(parent, person) {
  if (!person.image) return add(parent, "div", "", "blank");
  const img = add(parent, "img");
  img.alt = person.name;
  img.onerror = () => {
    const blank = document.createElement("div");
    blank.className = "blank";
    img.replaceWith(blank);
  };
  img.src = person.image;
}

function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}

SEASONS.forEach(season => {
  const section = add(document.getElementById("seasons"), "section");
  add(section, "h2", season.title);
  add(section, "p", season.status);
  if (season.winner) {
    const box = add(section, "article", "", "winner news");
    addPicture(box, season.winner);
    const text = add(box, "div");
    add(text, "h3", season.winner.name);
    add(text, "strong", "Winner");
    add(text, "p", season.winner.story);
    add(text, "h3", "Statement from " + season.winner.name);
    const quote = add(text, "blockquote");
    season.winner.statement.forEach(line => add(quote, "p", line));
  }

  const grid = add(section, "div", "", "cast");
  season.cast.forEach(queen => {
    const card = add(grid, "article", "", "queen");
    addPicture(card, queen);
    add(card, "h3", queen.name);
    if (queen.place) add(card, "p", queen.place);
  });

  if (season.episodes.length) {
    add(section, "h3", "Episodes");
    const list = add(section, "ul");
    season.episodes.forEach(episode => {
      const item = add(list, "li");
      if (episode.link) add(item, "a", episode.title).href = episode.link;
      else item.textContent = episode.title;
    });
  }
});
