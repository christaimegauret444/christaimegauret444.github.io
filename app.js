// =====================================================================
//  Moteur du portfolio : lit contenu.js et construit les pages.
//  Tu n'as pas besoin de modifier ce fichier.
// =====================================================================
const C = window.CONTENU, P = C.profil;
const LOCAL = location.protocol === "file:";               // sur ton PC : on montre aussi les rubriques vides
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const date = d => { if (!d) return ""; const [a, m, j] = String(d).split("-"); return (j ? +j + " " : "") + (m ? MOIS[+m - 1] + " " : "") + a; };
const tri = (l, k = "date") => [...l].sort((a, b) => String(b[k] || "").localeCompare(String(a[k] || "")));
const vide = (txt) => LOCAL ? `<div class="vide"><b>Rubrique vide</b><p>${txt}</p><p class="mono">→ ouvre editeur.html pour ajouter le premier élément</p></div>` : "";
const tags = l => l?.length ? `<div class="tags">${l.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : "";
const LIB = {
  conference: "Conférence", rencontre: "Rencontre", immersion: "Immersion", salon: "Salon", atelier: "Atelier", evenement: "Événement",
  ecole: "École", entreprise: "Entreprise", perso: "Personnel", site: "Site web", logiciel: "Logiciel", infrastructure: "Infrastructure",
  formation: "Formation", emploi: "Emploi", stage: "Stage", benevolat: "Bénévolat"
};

// ---------------- Les pages ----------------
const PAGES = [
  { id: "accueil", nom: "Accueil", plein: () => true },
  { id: "journal", nom: "Journal", plein: () => C.journal.length },
  { id: "projets", nom: "Projets", plein: () => C.projets.length },
  { id: "parcours", nom: "Parcours", plein: () => C.parcours.length },
  { id: "competences", nom: "Compétences", plein: () => (C.competences || []).length },
  { id: "reussites", nom: "Réussites", plein: () => C.resultats.length + C.certifications.length + C.prix.length },
  { id: "services", nom: "Services", plein: () => C.services.length },
  { id: "veille", nom: "Veille", plein: () => C.veille.length },
  { id: "recommandations", nom: "Recommandations", plein: () => C.recommandations.length },
  { id: "contact", nom: "Contact", plein: () => true }
];
const visibles = () => PAGES.filter(p => LOCAL || p.plein());

function filtres(liste, cle, cible) {
  const types = [...new Set(liste.map(x => x[cle]).filter(Boolean))];
  if (types.length < 2) return "";
  return `<div class="filtres" data-cible="${cible}"><button class="actif" data-f="*">Tout</button>${types.map(t => `<button data-f="${t}">${LIB[t] || t}</button>`).join("")}</div>`;
}

const RENDU = {
  accueil() {
    const derniers = tri(C.journal).slice(0, 3);
    return `
    <header class="hero">
      <div class="hero-texte">
        ${P.disponible ? `<p class="badge mono"><span class="point"></span> Disponible pour une alternance</p>` : ""}
        <h1>${esc(P.prenom)}<br><span class="degrade">${esc(P.nom)}</span></h1>
        <p class="role mono">&gt; <span id="frappe">${esc(P.phrases[0])}</span><span class="curseur">_</span></p>
        <p class="accroche">${esc(P.accroche)}</p>
        <div class="boutons"><a class="btn plein" href="${P.cv}" target="_blank">Télécharger mon CV</a><a class="btn" href="#projets">Voir mes projets</a></div>
      </div>
      <div class="hero-visuel">
        <div class="photo"><div class="anneau"></div><img src="${P.photo}" alt="Photo de ${esc(P.prenom)} ${esc(P.nom)}" onerror="this.remove()"><span class="mono">${esc(P.prenom[0] + P.nom[0])}</span></div>
        <div class="fenetre mono"><div class="barre"><i></i><i></i><i></i><span>alternance.js</span></div>
<pre><span class="k">const</span> moi = {
  <span class="p">formation</span>: <span class="s">"BTS SIO SLAM"</span>,
  <span class="p">ville</span>: <span class="s">"${esc(P.ville)}"</span>,
  <span class="p">apprend</span>: [${C.apprends.map(a => `<span class="s">"${esc(a)}"</span>`).join(", ")}],
  <span class="p">disponible</span>: <span class="k">${P.disponible}</span>
};</pre></div>
      </div>
    </header>
    <section class="chiffres">${C.chiffres.map(c => `<div><b>${esc(c.valeur)}</b><span>${esc(c.texte)}</span></div>`).join("")}</section>
    <section class="bloc"><p class="surtitre mono">en ce moment j'apprends</p><div class="apprends">${C.apprends.map(a => `<span>${esc(a)}</span>`).join("")}</div></section>
    ${derniers.length ? `<section class="bloc"><p class="surtitre mono">dernières nouvelles</p><h2>Journal</h2><div class="grille">${derniers.map(carteJournal).join("")}</div><a class="btn" href="#journal">Tout le journal →</a></section>` : ""}
    <section class="bloc"><p class="surtitre mono">à la une</p><h2>Projets</h2><div class="grille">${C.projets.slice(0, 3).map(carteProjet).join("")}</div><a class="btn" href="#projets">Tous les projets →</a></section>`;
  },

  journal() {
    const l = tri(C.journal);
    return entete("journal", "ce que je vis", "Journal", "Conférences, rencontres, immersions, salons : ce que j'ai vu et appris.") +
      (l.length ? filtres(l, "type", "journal") + `<div class="grille" id="journal">${l.map(carteJournal).join("")}</div>` : vide("Ajoute ton premier événement : date, titre, lieu, résumé et photos."));
  },

  projets() {
    const l = tri(C.projets);
    return entete("projets", "ce que j'ai construit", "Projets", "Projets d'école, en entreprise et personnels : sites, logiciels et infrastructures.") +
      filtres(l, "cadre", "projets") + `<div class="grille" id="projets">${l.map(carteProjet).join("")}</div>`;
  },

  parcours() {
    const l = C.parcours;
    return entete("parcours", "d'où je viens", "Parcours", "Formations, emplois, stages, immersions et bénévolat.") +
      filtres(l, "type", "frise") + `<ol class="frise" id="frise">${l.map(x => `<li data-type="${x.type}"><span class="annee mono">${esc([x.debut, x.fin].filter(Boolean).join(" – "))}</span>
      <div class="carte"><span class="niveau ok">${LIB[x.type] || x.type}</span><h3>${esc(x.titre)}</h3><p class="lieu">${esc(x.lieu)}</p>${x.resume ? `<p>${esc(x.resume)}</p>` : ""}</div></li>`).join("")}</ol>` +
      `<div class="grille deux"><div class="carte"><h3>Langues</h3><p>${C.langues.map(esc).join(" · ")}</p></div><div class="carte"><h3>Centres d'intérêt</h3><p>${C.interets.map(esc).join(" · ")}</p></div></div>`;
  },

  competences() {
    const l = C.competences || [], NIV = ["", "Découverte", "Bases", "À l'aise", "Solide", "Expert"];
    return entete("competences", "ce que je sais faire", "Compétences", "Mon niveau honnête, de 1 (découverte) à 5 (expert). Ce qui est en cours d'apprentissage est marqué en or.") +
      (l.length ? filtres(l, "categorie", "competences") + `<div class="grille" id="competences">${l.map(x => `<div class="carte competence" data-type="${esc(x.categorie)}">
        <span class="niveau ${x.apprend ? "app" : "ok"}">${x.apprend ? "j'apprends" : NIV[x.niveau] || ""}</span><h3>${esc(x.nom)}</h3>
        <div class="jauge${x.apprend ? " or" : ""}" style="--n:${(+x.niveau || 0) * 20}%"><i></i></div>${x.preuve ? `<p>${esc(x.preuve)}</p>` : ""}</div>`).join("")}</div>`
        : vide("Ajoute une compétence : nom, catégorie, niveau de 1 à 5 et une preuve (projet où tu l'as utilisée)."));
  },

  reussites() {
    const liste = (titre, l, f) => `<h3 class="sous">${titre}</h3>` + (l.length ? `<div class="grille">${tri(l).map(f).join("")}</div>` : vide("Rien pour l'instant dans « " + titre + " »."));
    return entete("reussites", "ce que j'ai obtenu", "Réussites", "Résultats d'examens, certifications et licences, prix et distinctions.") +
      liste("Résultats d'examens", C.resultats, x => `<div class="carte medaille"><span class="note mono">${esc(x.note)}</span><h3>${esc(x.titre)}</h3><p class="lieu">${date(x.date)}</p>${x.detail ? `<p>${esc(x.detail)}</p>` : ""}</div>`) +
      liste("Certifications et licences", C.certifications, x => `<div class="carte medaille"><span class="ico">✔</span><h3>${esc(x.titre)}</h3><p class="lieu">${esc(x.organisme)} · ${date(x.date)}</p>${x.lien ? `<a class="lien" href="${esc(x.lien)}" target="_blank" rel="noopener">Vérifier →</a>` : ""}</div>`) +
      liste("Prix et distinctions", C.prix, x => `<div class="carte medaille"><span class="ico">★</span><h3>${esc(x.titre)}</h3><p class="lieu">${esc(x.organisme)} · ${date(x.date)}</p>${x.detail ? `<p>${esc(x.detail)}</p>` : ""}</div>`);
  },

  services() {
    return entete("services", "ce que je peux apporter", "Services", "Ce que je sais faire pour vous, dès aujourd'hui.") +
      `<div class="grille">${C.services.map((s, i) => `<div class="carte service"><span class="num mono">0${i + 1}</span><h3>${esc(s.titre)}</h3><p>${esc(s.resume)}</p></div>`).join("")}</div>
      <p class="centre"><a class="btn plein" href="#contact">En parler ensemble</a></p>`;
  },

  veille() {
    const l = tri(C.veille);
    return entete("veille", "ce que je surveille", "Veille technologique", "Les sujets que je suis pour rester à jour.") +
      (l.length ? `<div class="grille">${l.map(x => `<article class="carte"><p class="date mono">${date(x.date)} · ${esc(x.source)}</p><h3>${esc(x.titre)}</h3><p>${esc(x.resume)}</p>${x.lien ? `<a class="lien" href="${esc(x.lien)}" target="_blank" rel="noopener">Lire la source →</a>` : ""}</article>`).join("")}</div>` : vide("Ajoute un article de veille : titre, source, lien et ton résumé."));
  },

  recommandations() {
    return entete("recommandations", "ce qu'on dit de moi", "Recommandations", "Ils ont travaillé avec moi.") +
      (C.recommandations.length ? `<div class="grille">${C.recommandations.map(r => `<figure class="carte reco"><blockquote>“${esc(r.citation)}”</blockquote><figcaption><b>${esc(r.nom)}</b><span>${esc(r.role)}${r.entreprise ? " · " + esc(r.entreprise) : ""}</span></figcaption>${r.pdf ? `<a class="lien" href="${esc(r.pdf)}" target="_blank">Lire la lettre →</a>` : ""}</figure>`).join("")}</div>` : vide("Ajoute une recommandation : nom, rôle, entreprise et une phrase de la lettre. Demande toujours l'accord de la personne."));
  },

  contact() {
    return entete("contact", "on travaille ensemble ?", "Contact", "") + `<div class="contact-boite">
      <h2 class="sans-ligne">Vous cherchez un alternant motivé ?</h2><p>Écrivez-moi : je réponds rapidement et je suis disponible pour un entretien.</p>
      <div class="boutons centre"><a class="btn plein" href="mailto:${P.email}">M'écrire un e-mail</a>${P.linkedin ? `<a class="btn" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ""}${P.github ? `<a class="btn" href="${P.github}" target="_blank" rel="noopener">GitHub</a>` : ""}</div></div>
      <h3 class="sous">Documents</h3><div class="grille">${C.documents.map(d => `<a class="carte doc" href="${esc(d.fichier)}" target="_blank"><span class="ico">⬇</span><h3>${esc(d.titre)}</h3><p class="mono">PDF</p></a>`).join("")}</div>`;
  }
};

function entete(id, sur, titre, txt) { return `<section class="bloc tete"><p class="surtitre mono">${sur}</p><h2>${titre}</h2>${txt ? `<p class="intro">${txt}</p>` : ""}</section>`; }

function carteJournal(x, i) {
  const ph = x.photos || [];
  return `<article class="carte journal" data-type="${x.type}">
    ${ph.length ? `<div class="vignettes n${Math.min(ph.length, 3)}">${ph.slice(0, 3).map((p, k) => `<img src="${esc(p)}" alt="${esc(x.titre)}" data-galerie="${esc(ph.join("|"))}" data-i="${k}">`).join("")}${ph.length > 3 ? `<span class="plus">+${ph.length - 3}</span>` : ""}</div>` : ""}
    <p class="date mono">${date(x.date)}${x.lieu ? " · " + esc(x.lieu) : ""}</p><span class="niveau ok">${LIB[x.type] || x.type}</span>
    <h3>${esc(x.titre)}</h3><p>${esc(x.resume)}</p>${x.lien ? `<a class="lien" href="${esc(x.lien)}" target="_blank" rel="noopener">En savoir plus →</a>` : ""}</article>`;
}

function carteProjet(x) {
  const i = C.projets.indexOf(x);
  return `<article class="carte projet" data-type="${x.cadre}" data-projet="${i}" tabindex="0">
    ${x.image ? `<div class="ecran"><div class="barre"><i></i><i></i><i></i><span>${esc(x.adresse || x.titre)}</span></div><img src="${esc(x.image)}" alt="${esc(x.titre)}"></div>` : ""}
    <p class="date mono">${LIB[x.cadre] || ""} · ${LIB[x.type] || ""} · ${date(x.date)}</p><h3>${esc(x.titre)}</h3><p>${esc(x.resume)}</p>${tags(x.tags)}
    <span class="lien">Voir le détail →</span></article>`;
}

// ---------------- Fenêtres (détail projet, galerie photo) ----------------
function ouvrir(html) { $("#fenetre .contenu").innerHTML = html; $("#fenetre").showModal(); }
function detailProjet(i) {
  const x = C.projets[i];
  ouvrir(`${x.image ? `<img class="grande" src="${esc(x.image)}" alt="${esc(x.titre)}">` : ""}<p class="date mono">${LIB[x.cadre] || ""} · ${LIB[x.type] || ""} · ${date(x.date)}</p>
    <h2 class="sans-ligne">${esc(x.titre)}</h2><p>${esc(x.resume)}</p>${x.points?.length ? `<ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}${tags(x.tags)}
    <div class="boutons">${x.lien ? `<a class="btn plein" href="${esc(x.lien)}" target="_blank" rel="noopener">Voir le site</a>` : ""}${x.code ? `<a class="btn" href="${esc(x.code)}" target="_blank" rel="noopener">Voir le code</a>` : ""}</div>`);
}
let gal = [], gi = 0;
function galerie(l, i) { gal = l; gi = i; montrer(); $("#galerie").showModal(); }
function montrer() { $("#galerie img").src = gal[gi]; $("#galerie .compteur").textContent = `${gi + 1} / ${gal.length}`; }

// ---------------- Navigation ----------------
function afficher() {
  const id = (location.hash.slice(1) || "accueil");
  const page = visibles().find(p => p.id === id) || PAGES[0];
  $("#page").innerHTML = RENDU[page.id]();
  document.querySelectorAll(".liens a").forEach(a => a.classList.toggle("actif", a.dataset.id === page.id));
  document.title = (page.id === "accueil" ? "" : page.nom + " · ") + `${P.prenom} ${P.nom}`;
  $(".liens").classList.remove("ouvert"); window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => document.querySelectorAll("#page > *").forEach((e, k) => setTimeout(() => e.classList.add("vu"), 60 * k)));
  if (page.id === "accueil") taper();
}
$(".liens").innerHTML = visibles().map(p => `<a href="#${p.id}" data-id="${p.id}" class="${p.id === "contact" ? "cta" : ""}">${p.nom}</a>`).join("");
$("#burger").onclick = () => $(".liens").classList.toggle("ouvert");
window.addEventListener("hashchange", afficher);

document.addEventListener("click", e => {
  const f = e.target.closest(".filtres button");
  if (f) {
    const box = f.parentElement; box.querySelectorAll("button").forEach(b => b.classList.toggle("actif", b === f));
    document.querySelectorAll(`#${box.dataset.cible} > *`).forEach(el => el.hidden = !(f.dataset.f === "*" || el.dataset.type === f.dataset.f));
    return;
  }
  const img = e.target.closest("[data-galerie]"); if (img) { galerie(img.dataset.galerie.split("|"), +img.dataset.i); return; }
  const pr = e.target.closest("[data-projet]"); if (pr) { detailProjet(+pr.dataset.projet); return; }
  if (e.target.matches("dialog") || e.target.closest(".fermer")) e.target.closest("dialog").close();
});
document.addEventListener("keydown", e => {
  if ($("#galerie").open && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { gi = (gi + (e.key === "ArrowRight" ? 1 : gal.length - 1)) % gal.length; montrer(); }
  if (e.key === "Enter" && e.target.dataset?.projet) detailProjet(+e.target.dataset.projet);
});
$("#galerie .suiv").onclick = () => { gi = (gi + 1) % gal.length; montrer(); };
$("#galerie .prec").onclick = () => { gi = (gi + gal.length - 1) % gal.length; montrer(); };

// ---------------- Texte qui s'écrit tout seul ----------------
let tmr;
function taper() {
  clearTimeout(tmr); const z = $("#frappe"); if (!z || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let i = 0, j = P.phrases[0].length, ef = true;
  function pas() {
    if (!document.body.contains(z)) return;
    z.textContent = P.phrases[i].slice(0, j);
    if (ef) { if (--j < 0) { ef = false; i = (i + 1) % P.phrases.length; j = 0; } }
    else if (++j > P.phrases[i].length) { ef = true; tmr = setTimeout(pas, 1600); return; }
    tmr = setTimeout(pas, ef ? 35 : 70);
  }
  tmr = setTimeout(pas, 2000);
}
afficher();
