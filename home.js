// Builds the page from content.js. You shouldn't need to edit this.
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

NEWS.slice(0, 3).forEach(item => {
  const card = make("article", "", "news");
  card.append(make("h3", item.title), make("small", item.date), make("p", item.text));
  document.getElementById("news").append(card);
});

document.getElementById("cast-title").textContent = CAST_TITLE;
CAST.forEach(queen => {
  const card = make("article", "", "queen");
  let picture = make("div");
  if (queen.image) {
    picture = make("img");
    picture.src = queen.image;
    picture.alt = queen.name;
  }
  card.append(picture, make("h3", queen.name));
  document.getElementById("cast").append(card);
});
