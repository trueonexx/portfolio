const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const src = (file) => "images/" + file;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.title = SITE.studio + " | Portfolio";
for (const el of document.querySelectorAll("[data-studio]")) el.textContent = SITE.studio;
$("[data-about]").textContent = SITE.about;
$("[data-contact]").textContent = SITE.contact;
$("[data-year]").textContent = new Date().getFullYear();

// the header turns solid once the page scrolls
const bar = $(".bar");
const onScroll = () => bar.classList.toggle("scrolled", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// fade and lift elements into view as they scroll in
const seen = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
const watch = (el) => (calm || !seen ? el.classList.add("in") : seen.observe(el));
document.querySelectorAll(".reveal").forEach(watch);

const grid = $(".grid");
const filters = $(".filters");

function render(type) {
  grid.replaceChildren();
  let i = 0;
  for (const p of PROJECTS.filter((p) => type === "All" || p.type === type)) {
    const card = make("figure", { className: (p.wide ? "card wide" : "card") + " reveal" });
    card.style.setProperty("--delay", (i++ % 3) * 90 + "ms");
    const img = make("img", { src: src(p.images[0][0]), alt: p.title, loading: "lazy", decoding: "async" });
    const label = make("figcaption");
    label.append(make("strong", { textContent: p.title }), make("em", { textContent: p.type }));
    card.append(img, label);
    grid.append(card);
    watch(card);
  }
  for (const b of filters.children) b.setAttribute("aria-pressed", b.textContent === type);
}

function show(type) {
  if (calm) return render(type);
  grid.classList.add("fading");
  setTimeout(() => { render(type); grid.classList.remove("fading"); }, 300);
}

for (const type of ["All", ...new Set(PROJECTS.map((p) => p.type))]) {
  const b = make("button", { textContent: type, type: "button" });
  b.onclick = () => show(type);
  filters.append(b);
}
render("All");

// copy the Discord name
const copy = $(".copy");
copy.onclick = async () => {
  const name = SITE.contact.replace(/^.*?:\s*/, "");
  try { await navigator.clipboard.writeText(name); copy.textContent = "Copied"; }
  catch { copy.textContent = name; }
  setTimeout(() => (copy.textContent = "Copy"), 1800);
};
