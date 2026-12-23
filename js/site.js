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
const question = texte => `Bonjour ${REGLAGES.nom}, ${texte.trim() || 'j’ai une question.'}`;
const boutonWhatsapp = (texte, message, id = '') => `<a class="plein wa" ${id && `id="${id}"`} href="${lienWhatsapp(message)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-3.400-1-5.900-4.200-6.300-4.800-.4-.6-1.200-1.700-1.200-3s.7-1.900.9-2.200c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200 0 .4-.1.500l-.5.600c-.2.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.2.100.4.100.5-.1l.8-1c.2-.2.400-.2.600-.1l2 .9c.3.200.5.200.5.400.1.100.1.600-.2 1z"/></svg>${texte}</a>`;

/* ---------- Morceaux réutilisés ---------- */
const fleche = (pas, nom) => `<button class="fleche ${pas < 0 ? 'av' : 'ap'}" data-pas="${pas}" aria-label="${nom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pas < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg></button>`;
const defile = (nom, vues) => `<div class="defile"><div class="piste" tabindex="0" role="group" aria-label="${nom}">${vues.join('')}</div>${fleche(-1, 'Photo précédente')}${fleche(1, 'Photo suivante')}</div>`;
const suite = '<svg class="suite" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const bouton = (texte, lien, classe = 'plein', plus = '') => `<a class="${classe}" href="#${lien}" ${plus}>${texte}${suite}</a>`;
const ecrit = texte => `<p class="ecrit" data-ecrit>${texte}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C6 15.500 3 12 3 8.500 3 6 5 4 7.300 4c2 0 3.700 1.200 4.700 3.200C13 5.200 14.700 4 16.700 4 19 4 21 6 21 8.500c0 3.500-3 7-9 11.500z"/></svg></p>`;
const photo = (cle, n = 2) => `images/produits/${cle}-${n}.jpg`;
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
    <div class="corps"><h3><a href="#meuble-${m.id}">${m.nom}</a></h3>
    <p class="sous">${m.type}</p>${nuances(m)}
    <a class="doux" data-demande="${m.id}" href="${lienWhatsapp(messageMeuble(m.id, c))}" target="_blank" rel="noopener" aria-label="Demander ${m.nom} sur WhatsApp">Demander<span> sur WhatsApp</span></a></div>
  </article>`;
};
const fil = (...liens) => `<nav class="fil large" aria-label="Fil d’Ariane"><a href="#accueil">Accueil</a>${liens.map(([t, h]) => ` / ${h ? `<a href="#${h}">${t}</a>` : t}`).join('')}</nav>`;
const grille = liste => `<div class="grille" data-suite>${liste.map(carte).join('')}</div>`;
const galerie = titre => `<section class="large bande">
    <div data-entree>${titre}<div class="pieces" role="group" aria-label="Pièce">${['Tous', ...new Set(GALERIE.map(g => g[2]))].map((t, i) => `<button data-piece="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
    <div class="galerie-pieces" data-suite>${GALERIE.map(([id, c, piece]) => `<a href="#meuble-${id}" data-voir="${c}" data-dans="${piece}"><img src="${image(id, c, 2)}" alt="" loading="lazy" width="600" height="600"><span>${meuble(id).nom}</span></a>`).join('')}</div></section>`;

/* ---------- Accueil ---------- */
const PAUSE = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>', LECTURE = '<path d="M8 5l11 7-11 7z"/>';
const PICTOS = {
  maison: '<path d="M3 11l9-8 9 8M5.500 9.500V20h13V9.500M10 20v-6h4v6"/>',
  couleurs: '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 1.900-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 12.500h.01M9.500 8h.01M14.500 8h.01"/>',
  photo: '<path d="M4 7.500h3.500L9 5h6l1.500 2.500H20V19H4z"/><circle cx="12" cy="13" r="3.500"/>',
  message: '<path d="M4 5h16v11.500H10L5.500 20v-3.500H4zM8.500 9.500h7M8.500 12.500h4"/>',
  coeur: '<path d="M12 20C6 15.500 3 12 3 8.500 3 6 5 4 7.300 4c2 0 3.700 1.200 4.700 3.200C13 5.200 14.700 4 16.700 4 19 4 21 6 21 8.500c0 3.500-3 7-9 11.500z"/>'
};
const picto = nom => `<svg class="picto" viewBox="0 0 24 24" aria-hidden="true">${PICTOS[nom]}</svg>`;
const tete = (sur, titre, droite = '') => `<div class="entete" data-entree><div><p class="sur">${sur}</p><h2>${titre}</h2></div>${droite}</div>`;
const deux = n => String(n).padStart(2, '0');
function accueil() {
  const a = meuble(AMBIANCE), actif = i => i ? '' : 'actif';
  const chiffres = `<dl class="chiffres">${[[MEUBLES.length, 'modèles'], [Object.keys(COULEURS).length, 'couleurs'], [PIECES.length, 'pièces']].map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
  return `<h1 class="cache">${REGLAGES.nom}</h1>
  <section class="hero" aria-label="À la une">
    <div class="plans">${UNE.map((u, i) => `<div class="plan ${actif(i)}">
      <div class="cadre"><img src="images/scenes/${u.photo}.jpg" alt="${meuble(u.meuble).nom}, ${nomCouleur(u.couleur).toLowerCase()}" ${i ? 'loading="lazy"' : ''} width="1680" height="1200">${ecrit(u.mot)}</div>
      <div class="large"><div class="titres"><p class="sur">${u.sur}</p><h2>${u.titre}</h2><p>${u.texte}</p>${bouton(u.bouton, u.lien)}${chiffres}</div></div></div>`).join('')}</div>
    <div class="reperes">
      <div>${UNE.map((u, i) => `<button data-plan="${i}" class="${actif(i)}" aria-label="Photo ${i + 1}">${deux(i + 1)}<span><i></i></span></button>`).join('')}</div>
      <div><button class="rond" id="pause" aria-label="Arrêter le défilement"><svg viewBox="0 0 24 24" aria-hidden="true">${PAUSE}</svg></button>${fleche(-1, 'Photo précédente')}${fleche(1, 'Photo suivante')}</div>
    </div>
  </section>
  <section class="atouts"><ul class="large" data-suite>${[
    ['maison', 'Toute la maison', 'Du salon au bureau'], ['couleurs', 'Plusieurs couleurs', 'À voir directement en photo'],
    ['photo', 'Des photos de près', 'La pièce, le détail, la matière'], ['message', 'Simple à demander', 'On en parle sur WhatsApp']
  ].map(([p, t, x]) => `<li>${picto(p)}<div><b>${t}</b><span>${x}</span></div></li>`).join('')}</ul></section>

  <section class="large bande">${tete('Par meuble', 'Trouvez le meuble qu’il vous faut', bouton('Tout voir', 'catalogue', 'fin'))}
    <div class="ronds" data-suite>${CATEGORIES.map(c => `<a href="#${c.id}"><span><img src="${photo(c.photo)}" alt="" loading="lazy" width="300" height="300"></span>${c.nom}</a>`).join('')}</div>
    <div class="duo" data-suite>${[['salon', 'La collection salon', 'Un salon clair et moderne', 'Canapés, fauteuils et tables basses.', 'Voir le salon'], ['chambre', 'L’essentiel de la chambre', 'Une chambre calme et élégante', 'Lits, chevets, commodes et armoires.', 'Voir la chambre']].map(([id, sur, titre, texte, b]) =>
      `<article class="fondu"><img src="${photo(PIECES.find(p => p.id === id).photo)}" alt="" loading="lazy" width="1200" height="1200"><div><p class="sur">${sur}</p><h3>${titre}</h3><p>${texte}</p>${bouton(b, id)}</div></article>`).join('')}</div>
  </section>

  <section style="padding-bottom:clamp(40px,6vw,80px)">
    <div class="large">${tete('Nouveautés', 'Les derniers meubles arrivés', `<div class="bras" data-rail>${bouton('Tout voir', 'nouveautes', 'fin')}${fleche(-1, 'Meubles précédents')}${fleche(1, 'Meubles suivants')}</div>`)}</div>
    <div class="rail" id="rail" tabindex="0" role="group" aria-label="Nouveautés" data-suite>${MEUBLES.filter(m => m.nouveau).map(carte).join('')}</div>
  </section>

  <section class="trio">
    <div class="glisse"><img src="${photo('niono/noyer')}" alt="Table à manger Niono avec des chaises jaunes" loading="lazy" data-parallaxe width="1200" height="1200"></div>
    <div class="dit" data-entree><p class="sur">La salle à manger</p><h2>Le plaisir de manger ensemble</h2><p>Des tables pour six ou huit personnes et des chaises pour les accompagner.</p>${bouton('Voir les tables', 'tables')}</div>
    <div class="gestes"><h2>Choisir, c’est simple</h2><ol data-suite>${[['photo', 'Faites défiler les photos'], ['couleurs', 'Touchez une couleur'], ['coeur', 'Gardez vos préférés'], ['message', 'Envoyez-les sur WhatsApp']].map(([p, t]) => `<li>${picto(p)}${t}</li>`).join('')}</ol></div>
  </section>
  <section class="large matieres" aria-label="Matières" data-suite>${MATIERES.map(x => { const n = MEUBLES.filter(m => m.mat === x.nom).length; return `<a href="#${x.id}"><img src="${photo(x.photo, 4)}" alt="" loading="lazy" width="96" height="96"><b>${x.nom}</b><span>${n} modèles</span></a>`; }).join('')}</section>

  <section class="idees">
    <div class="glisse"><img src="${photo('bougouni/gris')}" alt="Fauteuil Bougouni gris près d’un mur bleu" loading="lazy" data-parallaxe width="1200" height="1200"></div>
    <div class="dit" data-entree><p class="sur">Des idées pour chez vous</p><h2>Un seul meuble peut changer la pièce</h2><p>Regardez nos meubles installés dans une pièce.</p>${bouton('Voir les idées', 'inspirations')}</div>
    <div class="quatre" data-suite>${IDEES.map(([id, c]) => `<a href="#meuble-${id}" data-voir="${c}" aria-label="${meuble(id).nom}"><img src="${image(id, c, 2)}" alt="" loading="lazy" width="400" height="400"></a>`).join('')}</div>
    ${ecrit('Chez vous,\nà votre\ngoût')}
  </section>

  <section class="large bande">${tete('Essayez', 'Changez la couleur, regardez la pièce')}
    <div class="ambiance"><div class="scene"><img src="${image(a.id, couleurDe(a), 2)}" alt="${a.nom}" loading="lazy" width="1200" height="1200"></div>
    <div data-entree><h3>${a.nom}</h3><p class="sous">Couleur : <span id="nom-ambiance">${nomCouleur(couleurDe(a)).toLowerCase()}</span></p>
      <div class="nuances" role="group" aria-label="Couleur">${a.couleurs.map(c => `<button class="nuance" data-ambiance="${c}" aria-pressed="${c === couleurDe(a)}" aria-label="${nomCouleur(c)}"><i style="--c:${COULEURS[c][1]}"></i></button>`).join('')}</div>
      ${bouton('Voir ce fauteuil', 'meuble-' + a.id)}</div></div>
  </section>

  <section class="large" style="padding-bottom:clamp(40px,6vw,80px)">${tete('Dans la maison', 'Nos meubles en situation', bouton('Toutes les photos', 'inspirations', 'fin'))}
    <div class="six" data-suite>${CHEZ_VOUS.map(([id, c]) => `<a href="#meuble-${id}" data-voir="${c}" aria-label="${meuble(id).nom}"><img src="${image(id, c, 2)}" alt="" loading="lazy" width="400" height="400"></a>`).join('')}</div>
  </section>

  <section class="mot fondu"><img src="${photo('nioro/noyer')}" alt="" loading="lazy" width="1200" height="1200">
    <div class="large"><div data-entree><h2>Une question sur un meuble&nbsp;?</h2><p>Écrivez-la ici, elle s’ouvre dans WhatsApp.</p>
      <div class="ecrire"><label class="cache" for="mot">Votre question</label><input id="mot" type="text" placeholder="Votre question" autocomplete="off">${boutonWhatsapp('Écrire sur WhatsApp', question(''), 'mot-wa')}</div></div></div></section>`;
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
  <p style="margin-top:32px">${boutonWhatsapp('Ouvrir WhatsApp', question(''))}</p></section>`;

/* ---------- Catalogue ---------- */
const vierge = () => ({ couleurs: [], matieres: [] });
let filtre = vierge(), rayon;
/* Une page de liste : tous les meubles, une catégorie, une pièce ou une matière. */
function listeDe(id) {
  if (id === 'catalogue') return { nom: 'Tous les meubles', meubles: MEUBLES };
  const c = CATEGORIES.find(x => x.id === id), p = PIECES.find(x => x.id === id), t = MATIERES.find(x => x.id === id);
  return c ? { nom: c.nom, meubles: MEUBLES.filter(m => m.cat === id) }
    : p ? { nom: p.nom, meubles: p.meubles.map(meuble) }
    : t && { nom: t.titre, meubles: MEUBLES.filter(m => m.mat === t.nom) };
}
const TESTS = {
  couleurs: m => !filtre.couleurs.length || m.couleurs.some(c => filtre.couleurs.includes(c)),
  matieres: m => !filtre.matieres.length || filtre.matieres.includes(m.mat)
};
const trouver = sauf => rayon.meubles.filter(m => Object.keys(TESTS).every(k => k === sauf || TESTS[k](m)));
function catalogue() {
  const { nom: titre, meubles: base } = rayon, matieres = [...new Set(base.map(m => m.mat))].sort();
  const cases = (cle, valeurs, nom) => valeurs.map(v => `<label class="coche"><input type="checkbox" id="f-${v}" data-f="${cle}" value="${v}" ${filtre[cle].includes(v) ? 'checked' : ''}>${nom(v)}<small data-nb="${cle}:${v}"></small></label>`).join('');
  return `${fil([titre])}
  <div class="large"><h1>${titre}</h1></div>
  <div class="large liste">
    <details class="filtres" ${matchMedia('(min-width:961px)').matches ? 'open' : ''}><summary>Filtrer</summary><form id="filtres">
      <fieldset><legend>Couleur</legend>${cases('couleurs', Object.keys(COULEURS).filter(c => base.some(m => m.couleurs.includes(c))), c => `<i style="--c:${COULEURS[c][1]}"></i>${nomCouleur(c)}`)}</fieldset>
      ${matieres.length > 1 ? `<fieldset><legend>Matière</legend>${cases('matieres', matieres, x => x)}</fieldset>` : ''}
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
  const liste = listeDe(route);
  let titre = '';
  if (liste) {
    rayon = liste; titre = liste.nom;
    if (avant !== route) filtre = vierge();
    page.innerHTML = catalogue(); filtrer();
  } else if (m) { titre = m.nom; page.innerHTML = fiche(m); photos(m); }
  else if (PAGES[route]) { titre = PAGES[route][0]; page.innerHTML = PAGES[route][1](); }
  else { page.innerHTML = accueil(); Anim.une($('.hero')); }
  document.title = (titre && `${titre}, `) + REGLAGES.nom;
  for (const a of tous('#menu > a, .rayon > button')) {
    const ici = a.hash ? a.hash === '#' + route : a.parentElement.dataset.rayon === (PIECES.some(p => p.id === route) ? 'pieces' : liste || m ? 'meubles' : '');
    ici ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  Anim.suivre(page);
}

/* ---------- Recherche ---------- */
const simple = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const vider = () => ouvrirRecherche(false);
function ouvrirRecherche(oui) {
  $('#q').value = ''; $('#trouves').textContent = '';
  $('#recherche').classList.toggle('ouvert', oui); $('#loupe').setAttribute('aria-expanded', oui);
  if (oui) { ouvrirMenu(false); $('#q').focus(); }
}
function chercher() {
  const mots = simple($('#q').value).split(/\s+/).filter(x => x.length > 1).map(x => x.replace(/s$/, ''));
  if (!mots.length) { $('#trouves').textContent = ''; return; }
  const dansNom = m => mots.filter(x => simple(m.nom).includes(x)).length; // le nom compte plus que la catégorie
  const trouves = MEUBLES.filter(m => {
    const texte = simple([m.nom, m.type, m.mat, CATEGORIES.find(c => c.id === m.cat).nom, ...m.couleurs.map(nomCouleur)].join(' '));
    return mots.every(x => texte.includes(x));
  }).sort((a, b) => dansNom(b) - dansNom(a)).slice(0, 6);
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
  if (!e.target.closest('#recherche, #loupe')) vider();
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'loupe') return ouvrirRecherche(!$('#recherche').classList.contains('ouvert'));
  if (b.id === 'ouvrir') return ouvrirMenu(!$('#menu').classList.contains('ouvert'));
  if (b.parentElement.matches('.rayon')) {
    const id = b.parentElement.dataset.rayon;
    // À la souris le survol ouvre déjà le menu : le clic mène à la liste.
    if (large.matches && e.detail && e.pointerType !== 'touch') { parLien = true; location.hash = id === 'meubles' ? 'catalogue' : 'inspirations'; return; }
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
    for (const c of tous(`[data-carte="${m.id}"]`, page)) { $('.un', c).src = image(m.id, d.couleur); $('.deux', c).src = image(m.id, d.couleur, 2); $('.doux', c).href = lienWhatsapp(messageMeuble(m.id, d.couleur)); }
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
  } else if (d.pas && b.closest('.hero')) Anim.avancer(+d.pas);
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
  if (e.key === 'Enter' && e.target.id === 'mot') return $('#mot-wa').click();
  if (e.key !== 'Escape') return;
  const ouvert = ($('#recherche').classList.contains('ouvert') && $('#loupe')) || $('.rayon.ouvert > button') || ($('#menu').classList.contains('ouvert') && $('#ouvrir'));
  ouvrirMenu(false); vider(); if (ouvert) ouvert.focus();
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') return chercher();
  if (t.id === 'mot') { $('#mot-wa').href = lienWhatsapp(question(t.value)); return; }
  if (!t.dataset.f) return;
  const s = filtre[t.dataset.f]; t.checked ? s.push(t.value) : s.splice(s.indexOf(t.value), 1); filtrer();
});
$('#recherche').addEventListener('submit', e => { e.preventDefault(); $('#trouves a')?.click(); });

/* ---------- Menu ---------- */
const liens = liste => liste.map(x => `<li><a href="#${x.id}">${x.nom}</a></li>`).join('');
$('#menu').innerHTML = `<a href="#accueil">Accueil</a>
  <div class="rayon" data-rayon="meubles"><button aria-expanded="false">Meubles</button><div class="mega"><div class="large">
    <a class="tous" href="#catalogue">Tous les meubles</a>
    <ul class="colonnes">${CATEGORIES.map(c => `<li><a href="#${c.id}">${c.nom}</a><ul>${liens(MEUBLES.filter(m => m.cat === c.id).map(m => ({ id: 'meuble-' + m.id, nom: m.nom })))}</ul></li>`).join('')}</ul></div></div></div>
  <div class="rayon" data-rayon="pieces"><button aria-expanded="false">Pièces</button><div class="mega"><div class="large">
    <ul class="vignes">${PIECES.map(p => `<li><a href="#${p.id}"><img src="${photo(p.photo)}" alt="" loading="lazy" width="400" height="300">${p.nom}</a></li>`).join('')}</ul></div></div></div>
  <a href="#nouveautes">Nouveautés</a><a href="#inspirations">Inspirations</a><a href="#contact">Contact</a>`;
let attente;
for (const x of tous('.rayon')) {
  x.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(() => ouvrirRayon(x.dataset.rayon), $('.rayon.ouvert') ? 60 : 160); } });
  x.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && large.matches) { clearTimeout(attente); attente = setTimeout(() => ouvrirRayon(null), 220); } });
}
$('#menu').addEventListener('focusout', e => { if (large.matches && e.relatedTarget && !$('#menu').contains(e.relatedTarget)) ouvrirRayon(null); });
large.addEventListener('change', () => ouvrirMenu(false));
$('#pied-rayons').innerHTML = liens(CATEGORIES);
$('#pied-pieces').innerHTML = liens(PIECES);
sauver();
addEventListener('hashchange', afficher);
afficher();
}
