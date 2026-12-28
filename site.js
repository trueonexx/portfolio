const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const src = (file) => "images/" + file;

document.title = SITE.studio + " | Portfolio";
$("[data-studio]").textContent = SITE.studio;
$("[data-about]").textContent = SITE.about;
$("[data-contact]").textContent = SITE.contact;

const grid = $(".grid");
const filters = $(".filters");
const viewer = $("#viewer");

function show(type) {
  grid.replaceChildren();
  for (const p of PROJECTS.filter((p) => type === "All" || p.type === type)) {
    const card = make("button", { className: p.wide ? "card wide" : "card" });
    const img = make("img", { src: src(p.images[0][0]), alt: p.title, loading: "lazy" });
    const label = make("span");
    label.append(make("strong", { textContent: p.title }), make("em", { textContent: p.type }));
    card.append(img, label);
    card.onclick = () => open(p);
    grid.append(card);
  }
  for (const b of filters.children) b.setAttribute("aria-pressed", b.textContent === type);
}

function open(p) {
  const big = $(".stage img", viewer);
  $("h3", viewer).textContent = p.title;
  $(".info p", viewer).textContent = p.text;
  $("dl", viewer).replaceChildren(...Object.entries(p.stats).flatMap(([k, v]) =>
    [make("dt", { textContent: k }), make("dd", { textContent: v })]));
  $(".owner", viewer).textContent = p.credit || (p.owner ? "© " + p.owner + ". All rights reserved." : "");
  const canvas = $(".stage canvas", viewer);
  const mark = $(".mark", viewer);
  mark.textContent = p.owner ? "© " + p.owner : "";
  const mode = (three) => {
    big.hidden = three;
    canvas.hidden = mark.hidden = !three;
    $(".status", viewer).hidden = !three;
  };
  const thumbs = $(".thumbs", viewer);
  thumbs.replaceChildren(...p.images.map(([file, name]) => {
    const b = make("button", { textContent: name });
    b.onclick = () => {
      mode(false);
      big.src = src(file);
      big.alt = p.title + ", " + name;
      for (const t of thumbs.children) t.setAttribute("aria-pressed", t === b);
    };
    return b;
  }));
  const status = $(".status", viewer);
  status.textContent = "";
  if (p.model) {
    let views = [["3D 4K", "hd"], ["3D light", "light"]];
    // phones and small screens get the light model first, as the 4K one needs a lot of memory
    if (matchMedia("(max-width: 720px), (pointer: coarse)").matches) views = views.reverse();
    thumbs.prepend(...views.map(([name, quality]) => {
      const b = make("button", { textContent: name });
      b.onclick = () => {
        mode(true);
        for (const t of thumbs.children) t.setAttribute("aria-pressed", t === b);
        view3d(canvas, quality, (text) => { status.textContent = text; });
      };
      return b;
    }));
  }
  viewer.showModal();
  thumbs.firstChild.click();
}

for (const type of ["All", ...new Set(PROJECTS.map((p) => p.type))]) {
  const b = make("button", { textContent: type });
  b.onclick = () => show(type);
  filters.append(b);
}
$(".close", viewer).onclick = () => viewer.close();
viewer.onclick = (e) => { if (e.target === viewer) viewer.close(); };
show("All");
