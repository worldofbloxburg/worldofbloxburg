// Add your links here, for example { name: "YouTube", url: "https://youtube.com/@yourchannel" }
const LINKS = [];

if (!LINKS.length) {
  const item = document.createElement("li");
  item.textContent = "Links coming soon.";
  document.getElementById("links").append(item);
}

LINKS.forEach(link => {
  const item = document.createElement("li");
  const a = document.createElement("a");
  a.href = link.url;
  a.textContent = link.name;
  item.append(a);
  document.getElementById("links").append(item);
});
