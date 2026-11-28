type Theme = "atelier" | "editorial" | "horizon" | "nocturne" | "botanical" | "mono";
type View = "desktop" | "mobile";

interface Mockup {
  id: Theme;
  name: string;
  descriptor: string;
  location: string;
  accent: string;
  label: string;
  className: string;
}

const mockups: Mockup[] = [
  { id: "atelier", name: "Atelier solaire", descriptor: "Chaleureux · humain · texturé", location: "Montréal / Paris", accent: "#f06445", label: "AB", className: "theme-atelier" },
  { id: "editorial", name: "Édito brut", descriptor: "Typographique · culturel · précis", location: "Studio indépendant", accent: "#d7ff3f", label: "A/B", className: "theme-editorial" },
  { id: "horizon", name: "Horizon bleu", descriptor: "Premium · calme · stratégique", location: "Design & direction", accent: "#b5d7ff", label: "ALEX", className: "theme-horizon" },
  { id: "nocturne", name: "Signal nocturne", descriptor: "Tech · vibrant · immersif", location: "Digital experiences", accent: "#b4ff3c", label: "//AB", className: "theme-nocturne" },
  { id: "botanical", name: "Maison vivante", descriptor: "Organique · sensible · durable", location: "Création responsable", accent: "#e59d37", label: "ab.", className: "theme-botanical" },
  { id: "mono", name: "Forme fonctionnelle", descriptor: "Minimal · direct · intemporel", location: "Brand & produit", accent: "#ff5a35", label: "ALEX", className: "theme-mono" }
];

function requiredElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Élément introuvable : ${selector}`);
  return element;
}

const select = requiredElement<HTMLSelectElement>("#mockup-select");
const preview = requiredElement<HTMLElement>("#preview");
const counter = requiredElement<HTMLElement>("#counter");
const viewButtons = document.querySelectorAll<HTMLButtonElement>(".view-button");

mockups.forEach((mockup, index) => {
  const option = document.createElement("option");
  option.value = mockup.id;
  option.textContent = `${String(index + 1).padStart(2, "0")} — ${mockup.name}`;
  select.append(option);
});

let currentView: View = "desktop";

function renderMockup(theme: Theme): void {
  const mockup = mockups.find((item) => item.id === theme) ?? mockups[0];
  const number = String(mockups.indexOf(mockup) + 1).padStart(2, "0");
  counter.textContent = `${number} / 06`;
  preview.className = `preview-area view-${currentView} ${mockup.className}`;
  preview.innerHTML = `
    <article class="site-preview">
      <nav class="site-nav">
        <a class="brand" href="#top" aria-label="Retour en haut">${mockup.label}</a>
        <div class="nav-links"><a href="#approche">Approche</a><a href="#projets">Projets</a><a href="#contact">Contact</a></div>
        <button class="hamburger" type="button" aria-label="Ouvrir le menu" aria-expanded="false"><i></i><i></i><i></i></button>
      </nav>
      <div class="mobile-menu"><a href="#approche">Approche</a><a href="#projets">Projets</a><a href="#contact">Contact</a></div>
      <div class="site-content" id="top">
        <header class="hero">
          <div class="hero-meta"><span>01 — Portfolio</span><span>${mockup.location}</span></div>
          <div class="hero-copy"><p class="kicker">Designer numérique & développeur</p><h2>Je donne une <span>forme claire</span> aux idées ambitieuses.</h2><p class="hero-text">J'aide les marques qui veulent avancer à transformer une vision en expérience digitale utile, singulière et durable.</p><a class="cta" href="#contact">Parlons de votre projet <b>↗</b></a></div>
          <div class="hero-art" aria-hidden="true"><span class="art-shape shape-one"></span><span class="art-shape shape-two"></span><span class="art-orbit"></span><span class="art-note">Scroll to<br />explore ↓</span></div>
        </header>
        <section class="statement" id="approche"><p class="section-index">02 — Une approche sur mesure</p><h3>Pas de recette toute faite.<br /><em>Juste la bonne idée.</em></h3><p>De l'identité à l'interface, chaque détail est pensé pour rendre votre proposition évidente — et mémorable.</p></section>
        <section class="project-grid" id="projets"><div class="project-card card-a"><span>01 / Noma</span><strong>Objets qui<br />restent.</strong></div><div class="project-card card-b"><span>02 / Lumen</span><strong>Le futur<br />en clair.</strong></div><div class="project-card card-c"><span>03 / Alto</span><strong>Plus haut,<br />ensemble.</strong></div></section>
        <section class="contact-block" id="contact"><p class="section-index">03 — Parlons-nous</p><h3>Un projet en tête ?<br /><a href="mailto:bonjour@alexboud.studio">bonjour@alexboud.studio ↗</a></h3></section>
      </div>
    </article>`;
  const hamburger = preview.querySelector<HTMLButtonElement>(".hamburger");
  hamburger?.addEventListener("click", () => {
    const isOpen = preview.classList.toggle("menu-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

select.addEventListener("change", () => renderMockup(select.value as Theme));
viewButtons.forEach((button) => button.addEventListener("click", () => {
  currentView = button.dataset.view as View;
  viewButtons.forEach((item) => item.classList.toggle("is-active", item === button));
  renderMockup(select.value as Theme);
}));

renderMockup("atelier");
