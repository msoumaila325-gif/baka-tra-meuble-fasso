/* Tous les mouvements du site. Si le visiteur a demandé moins d'animations
   sur son appareil, chaque fonction affiche directement le résultat final. */
const Anim = (() => {
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const calme = () => reduit.matches;
  const ELAN = 'cubic-bezier(.2,.8,.2,1)';

  /* Apparition quand un bloc entre dans l'écran. data-entree : le bloc ; data-suite : ses éléments, l'un après l'autre. */
  const oeil = new IntersectionObserver(entrees => {
    let rang = 0;
    for (const { target, isIntersecting } of entrees) {
      if (!isIntersecting) continue;
      oeil.unobserve(target);
      // Les mots écrits à la main se tracent de gauche à droite.
      if ('ecrit' in target.dataset) { target.animate([{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)' }], { duration: 1600, delay: 250, easing: 'ease-in-out', fill: 'backwards' }); continue; }
      target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: 70 * rang++, easing: ELAN, fill: 'backwards' });
    }
  });
  function suivre(racine) {
    if (calme()) return;
    for (const x of racine.querySelectorAll('[data-entree], [data-suite] > *, [data-ecrit]')) oeil.observe(x);
  }

  /* Grandes photos de l'accueil. La barre qui se remplit donne le rythme : à la fin, photo suivante. */
  let hero, numero = 0;
  function montrer(n) {
    const total = hero.querySelectorAll('.plan').length;
    numero = (n + total) % total;
    for (const groupe of ['.plan', '[data-plan]']) hero.querySelectorAll(groupe).forEach((x, i) => x.classList.toggle('actif', i === numero));
    hero.querySelectorAll('.plan')[(numero + 1) % total].querySelector('img').loading = 'eager';
  }
  const avancer = pas => montrer(numero + pas);
  function une(el) {
    hero = el; numero = 0;
    hero.querySelectorAll('.plan')[1].querySelector('img').loading = 'eager';
    hero.addEventListener('animationend', e => { if (e.animationName === 'remplit') avancer(1); });
    let x0 = null;
    hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) avancer(dx < 0 ? 1 : -1); }, { passive: true });
  }

  /* Passage d'une page à l'autre : la photo de la carte s'agrandit jusqu'à la fiche, et inversement. */
  function changerPage(avant, apres, dessiner) {
    if (calme() || !document.startViewTransition) return dessiner();
    const nommer = route => {
      const autre = route === avant ? apres : avant;
      const photo = route.startsWith('meuble-') && !autre.startsWith('meuble-') ? document.querySelector('.galerie .defile')
        : autre.startsWith('meuble-') ? document.querySelector(`[data-carte="${autre.slice(7)}"] .vue`) : null;
      if (photo) photo.style.viewTransitionName = 'photo';
      return photo;
    };
    nommer(avant);
    let photo;
    const passage = document.startViewTransition(() => { dessiner(); photo = nommer(apres); });
    passage.ready.catch(() => {});
    passage.finished.finally(() => { if (photo) photo.style.viewTransitionName = ''; });
  }

  /* Pose une photo par-dessus l'ancienne, une fois chargée. */
  async function superposer(cadre, src, images = [{ opacity: 0 }, { opacity: 1 }], duree = 400) {
    const img = new Image(); img.src = src; img.alt = cadre.lastElementChild.alt;
    cadre.dataset.attendu = src;
    try { await img.decode(); } catch { return; }
    if (cadre.dataset.attendu !== src) return;
    cadre.append(img);
    if (!calme()) await img.animate(images, { duration: duree, easing: 'ease-in-out' }).finished;
    while (cadre.firstElementChild !== img && img.isConnected) cadre.firstElementChild.remove();
  }
  /* La nouvelle couleur se répand dans la pièce depuis le bouton touché. */
  function repeindre(cadre, src, bouton) {
    const c = cadre.getBoundingClientRect(), b = bouton.getBoundingClientRect();
    const x = Math.max(0, Math.min(c.width, b.x + b.width / 2 - c.x)), y = Math.max(0, Math.min(c.height, b.y + b.height / 2 - c.y));
    const rayon = Math.hypot(c.width, c.height);
    superposer(cadre, src, [{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${rayon}px at ${x}px ${y}px)` }], 900);
  }

  /* Tri de la galerie : les photos gardées glissent vers leur nouvelle place. */
  function trier(grille, garder) {
    const avant = new Map([...grille.children].filter(x => !x.hidden).map(x => [x, x.getBoundingClientRect()]));
    for (const x of grille.children) x.hidden = !garder(x);
    if (calme()) return;
    for (const x of grille.children) {
      if (x.hidden) continue;
      const a = avant.get(x), b = x.getBoundingClientRect();
      x.animate(a ? [{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: 'none' }] : [{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 550, easing: ELAN });
    }
  }

  /* Le meuble choisi s'envole vers « Ma sélection ». */
  function envoler(img, cible) {
    if (calme() || !img) return;
    const a = img.getBoundingClientRect(), b = cible.getBoundingClientRect(), copie = img.cloneNode();
    copie.style.cssText = `position:fixed;left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px;z-index:9;border-radius:10px;object-fit:cover;pointer-events:none`;
    document.body.append(copie);
    copie.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${b.x + b.width / 2 - a.x - a.width / 2}px, ${b.y + b.height / 2 - a.y - a.height / 2}px) scale(.08)`, opacity: .6 }], { duration: 750, easing: 'cubic-bezier(.5,-.1,.4,1)' })
      .finished.finally(() => { copie.remove(); cible.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 420, easing: ELAN }); });
  }
  const fondu = el => { if (!calme()) el.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: ELAN }); };

  /* Léger décalage de la grande photo pendant le défilement. */
  let prevu = false;
  addEventListener('scroll', () => {
    if (prevu || calme()) return;
    prevu = true;
    requestAnimationFrame(() => {
      prevu = false;
      for (const x of document.querySelectorAll('[data-parallaxe]')) {
        const r = x.parentElement.getBoundingClientRect();
        // La photo dépasse de 12 % en haut et en bas de son cadre.
        if (r.bottom > 0 && r.top < innerHeight) x.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -8).toFixed(2)}%)`;
      }
    });
  }, { passive: true });

  return { calme, suivre, une, montrer, avancer, changerPage, superposer, repeindre, trier, envoler, fondu };
})();
