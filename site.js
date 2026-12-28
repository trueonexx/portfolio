const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const src = (file) => "images/" + file;

document.title = SITE.studio + " | Portfolio";
$("[data-studio]").textContent = SITE.studio;
$("[data-about]").textContent = SITE.about;
$("[data-contact]").textContent = SITE.contact;

const grid = $(".grid");
const filters = $(".filters");

function show(type) {
  grid.replaceChildren();
  for (const p of PROJECTS.filter((p) => type === "All" || p.type === type)) {
    const card = make("figure", { className: p.wide ? "card wide" : "card" });
    const img = make("img", { src: src(p.images[0][0]), alt: p.title, loading: "lazy" });
    const label = make("figcaption");
    label.append(make("strong", { textContent: p.title }), make("em", { textContent: p.type }));
    card.append(img, label);
    grid.append(card);
  }
  for (const b of filters.children) b.setAttribute("aria-pressed", b.textContent === type);
}

for (const type of ["All", ...new Set(PROJECTS.map((p) => p.type))]) {
  const b = make("button", { textContent: type });
  b.onclick = () => show(type);
  filters.append(b);
}
show("All");
