/* Les mouvements du site qui ne sont pas en CSS. Si le visiteur a demandé moins
   d'animations sur son appareil, on affiche directement le résultat final. */
export const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ELAN = 'cubic-bezier(.2,.8,.2,1)';

/** Tri d'une grille : les éléments gardés glissent vers leur nouvelle place. */
export function trier(grille: HTMLElement, garder: (x: HTMLElement) => boolean) {
  const elements = [...grille.children] as HTMLElement[];
  const avant = new Map(elements.filter(x => !x.hidden).map(x => [x, x.getBoundingClientRect()]));
  for (const x of elements) x.hidden = !garder(x);
  if (calme()) return;
  for (const x of elements) {
    if (x.hidden) continue;
    const a = avant.get(x), b = x.getBoundingClientRect();
    x.animate(a ? [{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: 'none' }] : [{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 550, easing: ELAN });
  }
}

/** Le meuble choisi s'envole vers le cœur de l'en-tête. */
export function envoler(img: HTMLImageElement | null | undefined) {
  const cible = document.getElementById('nb-selection');
  if (calme() || !img || !cible) return;
  const a = img.getBoundingClientRect(), b = cible.getBoundingClientRect(), copie = img.cloneNode() as HTMLImageElement;
  copie.style.cssText = `position:fixed;left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px;z-index:9;border-radius:6px;object-fit:cover;pointer-events:none`;
  document.body.append(copie);
  copie.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${b.x + b.width / 2 - a.x - a.width / 2}px, ${b.y + b.height / 2 - a.y - a.height / 2}px) scale(.08)`, opacity: .6 }], { duration: 750, easing: 'cubic-bezier(.5,-.1,.4,1)' })
    .finished.finally(() => { copie.remove(); cible.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 420, easing: ELAN }); });
}
