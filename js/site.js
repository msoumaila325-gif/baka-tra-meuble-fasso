{
const $ = (s, r = document) => r.querySelector(s);
const tous = (s, r = document) => [...r.querySelectorAll(s)];
const page = $('#contenu');
const meuble = id => MEUBLES.find(m => m.id === id);
const image = (id, couleur, n = 1) => `images/produits/${id}/${couleur}-${n}.jpg`;
const nomCouleur = c => COULEURS[c][0];

/* La sélection reste dans le navigateur du visiteur, même après fermeture. */
const lire = cle => { try { return JSON.parse(localStorage.getItem(cle)) ?? []; } catch { return []; } };
let selection = lire('bt-selection').filter(s => meuble(s.id)?.couleurs.includes(s.couleur));
const couleurVue = {}; // couleur affichée pour chaque meuble
const couleurDe = m => couleurVue[m.id] ?? m.couleurs[0];
const estChoisi = m => selection.some(s => s.id === m.id && s.couleur === couleurDe(m));
function sauver() {
  try { localStorage.setItem('bt-selection', JSON.stringify(selection)); } catch {}
  $('#nb-selection').textContent = selection.length;
}
let minuterie;
function annoncer(html) {
  const a = $('#annonce'); a.innerHTML = html; a.classList.add('vu');
  clearTimeout(minuterie); minuterie = setTimeout(() => a.classList.remove('vu'), 4500);
}

/* ---------- WhatsApp ---------- */
const lienWhatsapp = texte => `https://wa.me/${REGLAGES.whatsapp}?text=${encodeURIComponent(texte)}`;
const ligne = (id, couleur) => `${meuble(id).nom}, couleur ${nomCouleur(couleur).toLowerCase()}`;
const messageMeuble = (id, couleur) => `Bonjour ${REGLAGES.nom}, je suis intéressé(e) par : ${ligne(id, couleur)}.`;
const messageListe = liste => `Bonjour ${REGLAGES.nom}, voici ma sélection :\n${liste.map(s => `- ${ligne(s.id, s.couleur)}`).join('\n')}`;
const boutonWhatsapp = (texte, message, id = '') => `<a class="plein wa" ${id && `id="${id}"`} href="${lienWhatsapp(message)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-3.400-1-5.900-4.200-6.300-4.800-.4-.6-1.200-1.700-1.200-3s.7-1.900.9-2.200c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200 0 .4-.1.500l-.5.600c-.2.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.2.100.4.100.5-.1l.8-1c.2-.2.400-.2.600-.1l2 .9c.3.200.5.200.5.400.1.100.1.600-.2 1z"/></svg>${texte}</a>`;

/* ---------- Morceaux réutilisés ---------- */
const fleche = (pas, nom) => `<button class="fleche ${pas < 0 ? 'av' : 'ap'}" data-pas="${pas}" aria-label="${nom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pas < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg></button>`;
const defile = (nom, vues) => `<div class="defile"><div class="piste" tabindex="0" role="group" aria-label="${nom}">${vues.join('')}</div>${fleche(-1, 'Photo précédente')}${fleche(1, 'Photo suivante')}</div>`;
const coeur = m => `<button class="coeur" data-choisir="${m.id}" aria-pressed="${estChoisi(m)}" aria-label="Ajouter ${m.nom} à ma sélection"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 2.5 12 2.5 8.4 2.5 5.500 4.700 3.500 7.300 3.500c2 0 3.700 1.100 4.700 3 1-1.900 2.700-3 4.700-3 2.600 0 4.800 2 4.800 4.900 0 3.600-2.500 7.200-9.500 12.100z"/></svg></button>`;
const nuances = m => `<div class="nuances" role="group" aria-label="Couleur">${m.couleurs.map(c =>
  `<button class="nuance" data-couleur="${c}" data-id="${m.id}" aria-pressed="${c === couleurDe(m)}" aria-label="${nomCouleur(c)}" title="${nomCouleur(c)}"><i style="--c:${COULEURS[c][1]}"></i></button>`).join('')}</div>`;
const carte = m => {
  const c = couleurDe(m);
  return `<article class="carte" data-carte="${m.id}">
    <a class="vue" href="#meuble-${m.id}" tabindex="-1" aria-hidden="true">
      <img class="un" src="${image(m.id, c)}" alt="" loading="lazy" width="500" height="400">
      <img class="deux" src="${image(m.id, c, 2)}" alt="" loading="lazy" width="500" height="400"></a>
    ${m.nouveau ? '<span class="badge">Nouveau</span>' : ''}${coeur(m)}
    <h3><a href="#meuble-${m.id}">${m.nom}</a></h3>
    <p class="sous">${m.type}</p>${nuances(m)}
  </article>`;
};
const fil = (...liens) => `<nav class="fil large" aria-label="Fil d’Ariane"><a href="#accueil">Accueil</a>${liens.map(([t, h]) => ` / ${h ? `<a href="#${h}">${t}</a>` : t}`).join('')}</nav>`;
const tuiles = CATEGORIES.map(c => `<a href="#${c.id}"><span class="fond"><img src="images/produits/${c.image}-1.jpg" alt="" width="300" height="300"></span>${c.nom}</a>`).join('');
const grille = liste => `<div class="grille" data-suite>${liste.map(carte).join('')}</div>`;
const galerie = titre => `<section class="large bande">
    <div data-entree>${titre}<div class="pieces" role="group" aria-label="Pièce">${['Tous', ...new Set(GALERIE.map(g => g[2]))].map((t, i) => `<button data-piece="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
    <div class="galerie-pieces" data-suite>${GALERIE.map(([id, c, piece]) => `<a href="#meuble-${id}" data-voir="${c}" data-dans="${piece}"><img src="${image(id, c, 2)}" alt="" loading="lazy" width="600" height="600"><span>${meuble(id).nom}</span></a>`).join('')}</div></section>`;

/* ---------- Accueil ---------- */
const PAUSE = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>', LECTURE = '<path d="M8 5l11 7-11 7z"/>';
function accueil() {
  const a = meuble(AMBIANCE), actif = i => i ? '' : 'actif';
  return `<h1 class="cache">${REGLAGES.nom}</h1>
  <section class="hero" aria-label="À la une">
    <div class="plans">${UNE.map(([f, id, c], i) => `<div class="plan ${actif(i)}"><picture><source media="(max-width:640px)" srcset="${image(id, c, 2)}"><img src="images/scenes/${f}.jpg" alt="${meuble(id).nom}, ${nomCouleur(c).toLowerCase()}" ${i ? 'loading="lazy"' : ''} width="2000" height="952"></picture></div>`).join('')}
      ${fleche(-1, 'Photo précédente')}${fleche(1, 'Photo suivante')}</div>
    <div class="large bandeau">
      <div class="titres">${UNE.map(([, id, c, titre, bouton], i) => `<div class="${actif(i)}"><h2>${titre}</h2><a class="plein dore" href="#meuble-${id}" data-voir="${c}">${bouton}</a></div>`).join('')}</div>
      <div class="reperes">${UNE.map((u, i) => `<button data-plan="${i}" class="${actif(i)}" aria-label="Photo ${i + 1}"><span><i></i></span></button>`).join('')}<button class="rond" id="pause" aria-label="Arrêter le défilement"><svg viewBox="0 0 24 24" aria-hidden="true">${PAUSE}</svg></button></div>
    </div>
  </section>
  <section class="large bande"><h2 class="cache">Rayons</h2><div class="familles" data-suite>${tuiles}</div></section>
  <section style="padding-bottom:clamp(40px,6vw,80px)">
    <div class="large"><div class="entete" data-entree><h2>Nouveautés</h2><div class="bras" data-rail>${fleche(-1, 'Meubles précédents')}${fleche(1, 'Meubles suivants')}</div></div></div>
    <div class="rail" id="rail" tabindex="0" role="group" aria-label="Nouveautés" data-suite>${MEUBLES.filter(m => m.nouveau).map(carte).join('')}</div>
  </section>
  <section class="ambiance">
    <div class="scene"><img src="${image(a.id, couleurDe(a), 2)}" alt="${a.nom}" loading="lazy" width="1200" height="1200"></div>
    <div data-entree><h2>Changez la couleur, regardez la pièce</h2><p><b>${a.nom}</b>, <span id="nom-ambiance">${nomCouleur(couleurDe(a)).toLowerCase()}</span></p>
      <div class="nuances" role="group" aria-label="Couleur">${a.couleurs.map(c => `<button class="nuance" data-ambiance="${c}" aria-pressed="${c === couleurDe(a)}" aria-label="${nomCouleur(c)}"><i style="--c:${COULEURS[c][1]}"></i></button>`).join('')}</div>
      <a class="plein" href="#meuble-${a.id}">Voir ce fauteuil</a></div>
  </section>
  ${galerie('<h2 style="margin-bottom:20px">Chez vous, pièce par pièce</h2>')}
  <section class="appel"><img src="images/scenes/salon-cuir.jpg" alt="" loading="lazy" data-parallaxe width="1800" height="960">
    <div data-entree><h2>Un meuble vous plaît&nbsp;?</h2><p>Écrivez-nous, on en parle sur WhatsApp.</p>${boutonWhatsapp('Ouvrir WhatsApp', `Bonjour ${REGLAGES.nom}, j’ai une question.`)}</div></section>`;
}

/* ---------- Nouveautés, inspirations, contact ---------- */
const nouveautes = () => `${fil(['Nouveautés'])}<div class="large" style="padding-bottom:72px"><h1 style="margin-bottom:28px">Nouveautés</h1>${grille(MEUBLES.filter(m => m.nouveau))}</div>`;
const inspirations = () => `${fil(['Inspirations'])}${galerie('<h1 style="margin-bottom:22px">Chez vous, pièce par pièce</h1>').replace('large bande', 'large')}
  <section class="salon bande" style="margin-top:clamp(40px,6vw,80px)"><div class="large">
    <div class="entete" data-entree><div><h2>Ce salon vous plaît&nbsp;?</h2><p>Touchez un numéro sur la photo pour retrouver le meuble.</p></div></div>
    <div class="photo" data-entree><img src="images/scenes/salon-cuir.jpg" alt="Salon en bois avec un canapé en cuir cognac et un fauteuil gris" loading="lazy" width="1800" height="960">
      ${SCENE.map((s, i) => `<button class="point" data-point="${s.id}" aria-pressed="${!i}" aria-label="${meuble(s.id).nom}" style="left:${s.x}%;top:${s.y}%">${i + 1}</button>`).join('')}</div>
    <div class="choix">
      ${SCENE.map((s, i) => `<article data-scene="${s.id}" class="${i ? '' : 'actif'}"><img src="${image(s.id, s.couleur)}" alt="" loading="lazy" width="120" height="96"><div><h3>${i + 1}. <a href="#meuble-${s.id}" data-voir="${s.couleur}">${meuble(s.id).nom}</a></h3><p class="sous">${nomCouleur(s.couleur)}</p></div></article>`).join('')}
      <div>${boutonWhatsapp('Demander ce salon', messageListe(SCENE))}</div>
    </div>
  </div></section>`;
const contact = () => `${fil(['Contact'])}<section class="large" style="padding-bottom:72px"><h1>Parlons de vos meubles</h1>
  <div class="trois">
    <div><h3>Choisissez</h3><p>Ouvrez un meuble, faites défiler ses photos et touchez la couleur qui vous plaît.</p></div>
    <div><h3>Gardez vos préférés</h3><p>Le cœur ajoute le meuble à votre sélection, dans la couleur affichée.</p></div>
    <div><h3>Écrivez-nous</h3><p>WhatsApp s’ouvre avec le nom et la couleur de chaque meuble déjà écrits.</p></div>
  </div>
  <p style="margin-top:32px">${boutonWhatsapp('Ouvrir WhatsApp', `Bonjour ${REGLAGES.nom}, j’ai une question.`)}</p></section>`;

/* ---------- Catalogue ---------- */
const vierge = () => ({ couleurs: [], matieres: [] });
let filtre = vierge(), rayon = '';
const TESTS = {
  couleurs: m => !filtre.couleurs.length || m.couleurs.some(c => filtre.couleurs.includes(c)),
  matieres: m => !filtre.matieres.length || filtre.matieres.includes(m.mat)
};
const trouver = sauf => MEUBLES.filter(m => (!rayon || m.cat === rayon) && Object.keys(TESTS).every(k => k === sauf || TESTS[k](m)));
function catalogue() {
  const titre = CATEGORIES.find(c => c.id === rayon)?.nom ?? 'Tous les meubles';
  const base = MEUBLES.filter(m => !rayon || m.cat === rayon);
  const cases = (cle, valeurs, nom) => valeurs.map(v => `<label class="coche"><input type="checkbox" id="f-${v}" data-f="${cle}" value="${v}" ${filtre[cle].includes(v) ? 'checked' : ''}>${nom(v)}<small data-nb="${cle}:${v}"></small></label>`).join('');
  return `${fil([titre])}
  <div class="large"><h1>${titre}</h1></div>
  <div class="large liste">
    <details class="filtres" ${matchMedia('(min-width:961px)').matches ? 'open' : ''}><summary>Filtrer</summary><form id="filtres">
      <fieldset><legend>Couleur</legend>${cases('couleurs', Object.keys(COULEURS).filter(c => base.some(m => m.couleurs.includes(c))), c => `<i style="--c:${COULEURS[c][1]}"></i>${nomCouleur(c)}`)}</fieldset>
      <fieldset><legend>Matière</legend>${cases('matieres', [...new Set(base.map(m => m.mat))].sort(), x => x)}</fieldset>
    </form></details>
    <div><p id="nb" aria-live="polite" style="margin-bottom:16px;font-weight:650"></p><div id="resultats"></div></div>
  </div>`;
}
function filtrer() {
  const liste = trouver();
  $('#nb').textContent = `${liste.length} meuble${liste.length > 1 ? 's' : ''}`;
  for (const n of tous('[data-nb]', page)) {
    const [cle, v] = n.dataset.nb.split(':');
    n.textContent = trouver(cle).filter(m => cle === 'couleurs' ? m.couleurs.includes(v) : m.mat === v).length;
  }
  // Un filtre de couleur montre directement le meuble dans cette couleur.
  if (filtre.couleurs.length) for (const m of liste) if (!filtre.couleurs.includes(couleurDe(m))) couleurVue[m.id] = m.couleurs.find(c => filtre.couleurs.includes(c));
  $('#resultats').innerHTML = liste.length ? grille(liste)
    : '<div class="vide"><h2>Aucun meuble ne correspond</h2><p>Enlevez une couleur ou une matière.</p><button class="plein" data-zero>Effacer les filtres</button></div>';
  Anim.suivre($('#resultats'));
}

/* ---------- Fiche d'un meuble ---------- */
const VUES = ['de face', 'dans la pièce', 'en détail', 'matière'];
const texteChoix = m => estChoisi(m) ? 'Dans ma sélection' : 'Ajouter à ma sélection';
function fiche(m) {
  const cat = CATEGORIES.find(c => c.id === m.cat);
  const proches = [...MEUBLES.filter(x => x.cat === m.cat && x !== m), ...MEUBLES.filter(x => x.cat !== m.cat)].slice(0, 4);
  return `${fil([cat.nom, cat.id], [m.nom])}
  <div class="large fiche">
    <div class="galerie" id="galerie"></div>
    <div class="infos">
      <div><h1>${m.nom}</h1><p class="sous">${m.type}</p></div>
      <div><p><b>Couleur :</b> <span id="couleur"></span></p>${nuances(m)}</div>
      <p><b>Matière :</b> ${m.mat.toLowerCase()}</p>
      ${boutonWhatsapp('Demander sur WhatsApp', messageMeuble(m.id, couleurDe(m)), 'wa')}
      <button class="contour" id="choix" data-choisir="${m.id}"></button>
    </div>
  </div>
  <section class="large" style="padding-bottom:72px"><h2 style="margin-bottom:24px">À voir aussi</h2>${grille(proches)}</section>`;
}
function photos(m) {
  const c = couleurDe(m);
  $('#galerie').innerHTML = defile(`Photos de ${m.nom}`, VUES.map((t, i) => `<div class="${i ? '' : 'face'}"><img src="${image(m.id, c, i + 1)}" alt="${m.nom}, ${nomCouleur(c).toLowerCase()}, ${t}" width="1000" height="800"></div>`)) +
    `<div class="vignettes">${VUES.map((t, i) => `<button data-photo="${i}" aria-pressed="${!i}" aria-label="Photo ${t}"><img src="${image(m.id, c, i + 1)}" alt=""></button>`).join('')}</div>`;
  const piste = $('.piste', page);
  piste.addEventListener('scroll', () => {
    const n = Math.round(piste.scrollLeft / piste.clientWidth);
    tous('[data-photo]', page).forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  });
  $('#couleur').textContent = nomCouleur(c);
  $('#wa').href = lienWhatsapp(messageMeuble(m.id, c));
  $('#choix').textContent = texteChoix(m);
}

/* ---------- Ma sélection ---------- */
const pageSelection = () => `${fil(['Ma sélection'])}<div class="large"><h1>Ma sélection</h1></div>${selection.length ? `
  <div class="large choisis"><div>${selection.map((s, i) => `<article class="article">
      <a class="fond" href="#meuble-${s.id}" data-voir="${s.couleur}" tabindex="-1" aria-hidden="true"><img src="${image(s.id, s.couleur)}" alt="" width="150" height="120"></a>
      <div><h3><a href="#meuble-${s.id}" data-voir="${s.couleur}">${meuble(s.id).nom}</a></h3><p class="sous">${nomCouleur(s.couleur)}</p></div>
      <button class="lien" data-retirer="${i}">Retirer</button></article>`).join('')}</div>
    <aside class="resume"><h2>${selection.length} meuble${selection.length > 1 ? 's' : ''}</h2><p>WhatsApp s’ouvre avec cette liste déjà écrite. Nous vous répondons dans la discussion.</p>${boutonWhatsapp('Envoyer sur WhatsApp', messageListe(selection))}</aside></div>`
  : '<div class="large bande"><div class="vide"><h2>Rien pour le moment</h2><p>Touchez le cœur d’un meuble pour l’ajouter ici.</p><a class="plein" href="#catalogue">Voir les meubles</a></div></div>'}`;

/* ---------- Navigation ---------- */
const PAGES = { nouveautes: ['Nouveautés', nouveautes], inspirations: ['Inspirations', inspirations], contact: ['Contact', contact], selection: ['Ma sélection', pageSelection] };
const large = matchMedia('(min-width:961px)');
function ouvrirRayon(id) {
  for (const x of tous('.rayon')) { const oui = x.dataset.rayon === id; x.classList.toggle('ouvert', oui); $('button', x).setAttribute('aria-expanded', oui); }
  $('#voile').classList.toggle('vu', !!id || $('#menu').classList.contains('ouvert'));
}
function ouvrirMenu(oui) {
  $('#menu').classList.toggle('ouvert', oui); $('#ouvrir').setAttribute('aria-expanded', oui);
  document.body.style.overflow = oui && !large.matches ? 'hidden' : '';
  ouvrirRayon(null);
}
let route = '';
const positions = {}; // hauteur de lecture de chaque page, pour le bouton Retour
let parLien = false;
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { positions[route] = scrollY; }, { passive: true });

function afficher(e) {
  const avant = route, suivante = location.hash.slice(1) || 'accueil';
  if (suivante === 'contenu') { page.focus(); if (avant) return; }
  route = suivante === 'contenu' ? 'accueil' : suivante;
  const y = parLien ? 0 : positions[route] ?? 0;
  parLien = false;
  if (!e) return dessiner(avant);
  $('#annonce').classList.remove('vu'); vider(); ouvrirMenu(false);
  Anim.changerPage(avant, route, () => { dessiner(avant); scrollTo({ top: y, behavior: 'instant' }); page.focus({ preventScroll: true }); });
}
function dessiner(avant) {
  const m = route.startsWith('meuble-') && meuble(route.slice(7));
  const cat = CATEGORIES.find(c => c.id === route);
  let titre = '';
  if (cat || route === 'catalogue') {
    rayon = cat ? route : ''; titre = cat?.nom ?? 'Tous les meubles';
    if (avant !== route) filtre = vierge();
    page.innerHTML = catalogue(); filtrer();
  } else if (m) { titre = m.nom; page.innerHTML = fiche(m); photos(m); }
  else if (PAGES[route]) { titre = PAGES[route][0]; page.innerHTML = PAGES[route][1](); }
  else { page.innerHTML = accueil(); Anim.une($('.hero')); }
  document.title = (titre && `${titre}, `) + REGLAGES.nom;
  for (const a of tous('#menu > a, .rayon > button')) {
    const ici = a.hash ? a.hash === '#' + route : a.parentElement.dataset.rayon === (m ? m.cat : route);
    ici ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  Anim.suivre(page);
}

/* ---------- Recherche ---------- */
const simple = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const vider = () => { $('#q').value = ''; $('#trouves').textContent = ''; };
function chercher() {
  const mots = simple($('#q').value).split(/\s+/).filter(x => x.length > 1).map(x => x.replace(/s$/, ''));
  if (!mots.length) { $('#trouves').textContent = ''; return; }
  const trouves = MEUBLES.filter(m => {
    const texte = simple([m.nom, m.type, m.mat, CATEGORIES.find(c => c.id === m.cat).nom, ...m.couleurs.map(nomCouleur)].join(' '));
    return mots.every(x => texte.includes(x));
  }).slice(0, 6);
  $('#trouves').innerHTML = trouves.map(m => {
    const c = m.couleurs.find(x => mots.includes(simple(nomCouleur(x)))) ?? couleurDe(m);
    return `<a href="#meuble-${m.id}" data-voir="${c}"><img src="${image(m.id, c)}" alt="" width="64" height="51"><span><b>${m.nom}</b><br><span class="sous">${m.type}</span></span></a>`;
  }).join('') || '<p>Aucun meuble trouvé.</p>';
}

/* ---------- Actions ---------- */
function marquer(m) {
  for (const x of tous(`[data-choisir="${m.id}"]`, page)) x.setAttribute('aria-pressed', estChoisi(m));
  if ($('#choix')?.dataset.choisir === m.id) $('#choix').textContent = texteChoix(m);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button, a');
  if (!e.target.closest('header')) ouvrirMenu(false);
  if (!e.target.closest('#recherche')) vider();
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'ouvrir') return ouvrirMenu(!$('#menu').classList.contains('ouvert'));
  if (b.parentElement.matches('.rayon')) {
    const id = b.parentElement.dataset.rayon;
    // À la souris le survol ouvre déjà le menu : le clic mène au rayon.
    if (large.matches && e.detail && e.pointerType !== 'touch') { parLien = true; location.hash = id; return; }
    return ouvrirRayon(b.parentElement.classList.contains('ouvert') ? null : id);
  }
  if (b.hash) { parLien = b.hash !== location.hash; if (!parLien && b.closest('header')) { ouvrirMenu(false); vider(); scrollTo(0, 0); } }
  if (d.voir) couleurVue[b.hash.slice(8)] = d.voir;
  if (d.choisir) {
    const m = meuble(d.choisir), couleur = couleurDe(m);
    const ajout = !estChoisi(m);
    if (!ajout) selection = selection.filter(s => !(s.id === m.id && s.couleur === couleur));
    else { selection.push({ id: m.id, couleur }); annoncer(`${m.nom} ajouté. <a href="#selection">Voir ma sélection</a>`); }
    sauver(); marquer(m);
    if (ajout) Anim.envoler(b.closest('.carte')?.querySelector('.un') ?? $('.galerie .piste img', page), $('#nb-selection'));
  } else if (d.couleur) {
    const m = meuble(d.id); couleurVue[m.id] = d.couleur;
    for (const x of tous(`.nuance[data-id="${m.id}"]`, page)) x.setAttribute('aria-pressed', x.dataset.couleur === d.couleur);
    for (const c of tous(`[data-carte="${m.id}"]`, page)) { $('.un', c).src = image(m.id, d.couleur); $('.deux', c).src = image(m.id, d.couleur, 2); }
    if (route === 'meuble-' + m.id) { photos(m); Anim.fondu($('.galerie .piste', page)); }
    marquer(m);
  } else if (d.ambiance) {
    couleurVue[AMBIANCE] = d.ambiance;
    for (const x of tous('[data-ambiance]', page)) x.setAttribute('aria-pressed', x === b);
    $('#nom-ambiance').textContent = nomCouleur(d.ambiance).toLowerCase();
    Anim.repeindre($('.scene', page), image(AMBIANCE, d.ambiance, 2), b);
  } else if (d.piece) {
    for (const x of tous('[data-piece]', page)) x.setAttribute('aria-pressed', x === b);
    Anim.trier($('.galerie-pieces', page), x => d.piece === 'Tous' || x.dataset.dans === d.piece);
  } else if (d.plan) Anim.montrer(+d.plan);
  else if (b.id === 'pause') {
    const arret = $('.hero').classList.toggle('pause');
    b.setAttribute('aria-label', arret ? 'Reprendre le défilement' : 'Arrêter le défilement'); $('svg', b).innerHTML = arret ? LECTURE : PAUSE;
  } else if (d.pas && b.closest('.plans')) Anim.avancer(+d.pas);
  else if (d.pas && b.closest('[data-rail]')) {
    const p = $('#rail'), fin = p.scrollWidth - p.clientWidth - 4;
    p.scrollTo({ left: d.pas > 0 && p.scrollLeft >= fin ? 0 : d.pas < 0 && p.scrollLeft < 4 ? fin + 4 : p.scrollLeft + d.pas * p.clientWidth * .75, behavior: Anim.calme() ? 'instant' : 'smooth' });
  } else if (d.pas) {
    const p = $('.piste', b.parentElement), n = p.children.length, i = Math.round(p.scrollLeft / p.clientWidth);
    p.scrollTo({ left: ((i + +d.pas + n) % n) * p.clientWidth });
  } else if (d.photo) { const p = $('.piste', page); p.scrollTo({ left: d.photo * p.clientWidth }); }
  else if (d.point) {
    for (const x of tous('.point', page)) x.setAttribute('aria-pressed', x === b);
    for (const x of tous('[data-scene]', page)) x.classList.toggle('actif', x.dataset.scene === d.point);
  } else if (d.retirer) { selection.splice(+d.retirer, 1); sauver(); dessiner(route); page.focus({ preventScroll: true }); }
  else if ('zero' in d) { filtre = vierge(); dessiner(route); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const ouvert = $('.rayon.ouvert > button') ?? ($('#menu').classList.contains('ouvert') && $('#ouvrir'));
  ouvrirMenu(false); vider(); if (ouvert) ouvert.focus();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') return chercher();
  if (!t.dataset.f) return;
  const s = filtre[t.dataset.f]; t.checked ? s.push(t.value) : s.splice(s.indexOf(t.value), 1); filtrer();
});
$('#recherche').addEventListener('submit', e => { e.preventDefault(); $('#trouves a')?.click(); });

/* ---------- Menu ---------- */
$('#menu').innerHTML = `<a href="#nouveautes">Nouveautés</a>${CATEGORIES.map(c => {
  const liste = MEUBLES.filter(m => m.cat === c.id);
  return `<div class="rayon" data-rayon="${c.id}"><button aria-expanded="false">${c.nom}</button><div class="mega"><div>
    <ul><li><a href="#${c.id}">Tout voir</a></li>${liste.map(m => `<li><a href="#meuble-${m.id}" data-apercu="${image(m.id, m.couleurs[0], 2)}">${m.nom}</a></li>`).join('')}</ul>
    <figure><img src="${image(liste[0].id, liste[0].couleurs[0], 2)}" alt="" loading="lazy"></figure></div></div></div>`;
}).join('')}<a href="#inspirations">Inspirations</a><a href="#contact">Contact</a>`;
let attente;
for (const x of tous('.rayon')) {
  x.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(() => ouvrirRayon(x.dataset.rayon), $('.rayon.ouvert') ? 60 : 160); } });
  x.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(() => ouvrirRayon(null), 220); } });
  // La photo du menu suit le meuble survolé.
  for (const nom of ['pointerover', 'focusin']) x.addEventListener(nom, e => {
    const a = e.target.closest('[data-apercu]'), cadre = $('figure', x);
    if (a && large.matches && !cadre.lastElementChild.src.endsWith(a.dataset.apercu)) Anim.superposer(cadre, a.dataset.apercu);
  });
}
$('#menu').addEventListener('focusout', e => { if (large.matches && e.relatedTarget && !$('#menu').contains(e.relatedTarget)) ouvrirRayon(null); });
large.addEventListener('change', () => ouvrirMenu(false));
$('#pied-rayons').innerHTML = CATEGORIES.map(c => `<li><a href="#${c.id}">${c.nom}</a></li>`).join('');
sauver();
addEventListener('hashchange', afficher);
afficher();
}
