'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { calme } from '@/lib/animations';
import { nomCouleur, photo } from '@/lib/photos';
import type { Couleur, MeubleAvecPhotos } from '@/lib/types';
import { useBoutique } from './Boutique';
import { Bouton } from './Liens';
import { teinte } from './Pastilles';

type Couche = { cle: number; couleur: Couleur; depuis?: { x: number; y: number } };

/** Un meuble dont la couleur change dans la pièce : la nouvelle photo se répand depuis le bouton touché. */
export function Ambiance({ m }: { m: MeubleAvecPhotos }) {
  const { choisirCouleur } = useBoutique();
  const scene = useRef<HTMLDivElement>(null);
  const [couches, setCouches] = useState<Couche[]>([{ cle: 0, couleur: m.couleurs[0] }]);
  const couleur = couches.at(-1)!.couleur;

  const peindre = (c: Couleur, bouton: HTMLElement) => {
    if (c === couleur) return;
    const s = scene.current!.getBoundingClientRect(), b = bouton.getBoundingClientRect();
    const borner = (v: number, max: number) => Math.max(0, Math.min(max, v));
    choisirCouleur(m.id, c);
    setCouches(avant => [...avant, { cle: avant.at(-1)!.cle + 1, couleur: c, depuis: { x: borner(b.x + b.width / 2 - s.x, s.width), y: borner(b.y + b.height / 2 - s.y, s.height) } }]);
  };
  const chargee = async (img: HTMLImageElement, { cle, depuis }: Couche) => {
    if (!depuis) return;
    img.style.visibility = 'visible';
    if (!calme()) {
      const ou = `at ${depuis.x}px ${depuis.y}px`;
      await img.animate([{ clipPath: `circle(0 ${ou})` }, { clipPath: `circle(${Math.hypot(img.clientWidth, img.clientHeight)}px ${ou})` }], { duration: 900, easing: 'ease-in-out' }).finished.catch(() => {});
    }
    setCouches(avant => avant.filter(x => x.cle >= cle));
  };
  return (
    <div className="ambiance">
      <div className="scene" ref={scene}>
        {couches.map(c => (
          <Image key={c.cle} src={photo(m, c.couleur, 2)} alt={m.nom} width={1200} height={1200} sizes="(max-width:640px) 100vw, 66vw"
            loading={c.depuis ? 'eager' : 'lazy'} style={c.depuis && { visibility: 'hidden' }} onLoad={e => chargee(e.currentTarget, c)} />
        ))}
      </div>
      <div data-entree>
        <h3>{m.nom}</h3><p className="sous">Couleur : {nomCouleur(couleur).toLowerCase()}</p>
        <div className="nuances" role="group" aria-label="Couleur">
          {m.couleurs.map(c => <button key={c} className="nuance" data-ambiance={c} aria-pressed={c === couleur} aria-label={nomCouleur(c)} onClick={e => peindre(c, e.currentTarget)}><i style={teinte(c)} /></button>)}
        </div>
        <Bouton href={`/meuble/${m.id}`}>Voir ce meuble</Bouton>
      </div>
    </div>
  );
}
