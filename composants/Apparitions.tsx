'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { calme, ELAN } from '@/lib/animations';

/** Anime le contenu d'une page quand il entre dans l'écran.
    data-entree : le bloc apparaît ; data-suite : ses éléments, l'un après l'autre ;
    data-ecrit : les mots se tracent ; data-parallaxe : la photo glisse un peu pendant le défilement. */
export function Apparitions({ children }: { children: ReactNode }) {
  const racine = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calme()) return;
    const page = racine.current!;
    const oeil = new IntersectionObserver(entrees => {
      let rang = 0;
      for (const { target, isIntersecting } of entrees) {
        if (!isIntersecting) continue;
        oeil.unobserve(target);
        if ('ecrit' in (target as HTMLElement).dataset) target.animate([{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)' }], { duration: 1600, delay: 250, easing: 'ease-in-out', fill: 'backwards' });
        else target.animate([{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: 70 * rang++, easing: ELAN, fill: 'backwards' });
      }
    });
    for (const x of page.querySelectorAll('[data-entree], [data-suite] > *, [data-ecrit]')) oeil.observe(x);

    let prevu = 0;
    const photos = page.querySelectorAll<HTMLElement>('[data-parallaxe]');
    const glisser = () => {
      prevu ||= requestAnimationFrame(() => {
        prevu = 0;
        for (const x of photos) {
          const r = x.parentElement!.getBoundingClientRect();
          // La photo dépasse de 12 % en haut et en bas de son cadre.
          if (r.bottom > 0 && r.top < innerHeight) x.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -8).toFixed(2)}%)`;
        }
      });
    };
    addEventListener('scroll', glisser, { passive: true });
    return () => { oeil.disconnect(); removeEventListener('scroll', glisser); cancelAnimationFrame(prevu); };
  }, []);
  return <div ref={racine}>{children}</div>;
}
