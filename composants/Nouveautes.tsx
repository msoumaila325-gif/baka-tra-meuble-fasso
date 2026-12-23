'use client';

import { useRef } from 'react';
import { calme } from '@/lib/animations';
import type { MeubleAvecPhotos } from '@/lib/types';
import { Carte } from './Carte';
import { Fleche } from './Icones';
import { Bouton } from './Liens';

/** La bande de nouveautés de l'accueil, à faire défiler. */
export function Nouveautes({ meubles }: { meubles: MeubleAvecPhotos[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const defiler = (pas: -1 | 1) => {
    const p = rail.current!, fin = p.scrollWidth - p.clientWidth - 4;
    const left = pas > 0 && p.scrollLeft >= fin ? 0 : pas < 0 && p.scrollLeft < 4 ? fin + 4 : p.scrollLeft + pas * p.clientWidth * .75;
    p.scrollTo({ left, behavior: calme() ? 'instant' : 'smooth' });
  };
  return (
    <section style={{ paddingBottom: 'clamp(40px,6vw,80px)' }}>
      <div className="large"><div className="entete" data-entree>
        <div><p className="sur">Nouveautés</p><h2>Les derniers meubles arrivés</h2></div>
        <div className="bras"><Bouton href="/nouveautes" classe="fin">Tout voir</Bouton>
          <Fleche pas={-1} nom="Meubles précédents" onClick={() => defiler(-1)} /><Fleche pas={1} nom="Meubles suivants" onClick={() => defiler(1)} /></div>
      </div></div>
      <div className="rail" id="rail" ref={rail} tabIndex={0} role="group" aria-label="Nouveautés" data-suite>{meubles.map(m => <Carte key={m.id} m={m} />)}</div>
    </section>
  );
}
