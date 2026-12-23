'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, ViewTransition } from 'react';
import { envoler } from '@/lib/animations';
import { nomCouleur } from '@/lib/photos';
import type { MeubleAvecPhotos } from '@/lib/types';
import { messageMeuble } from '@/lib/whatsapp';
import { useBoutique } from './Boutique';
import { Fleche } from './Icones';
import { BoutonWhatsapp } from './Liens';
import { Pastilles } from './Pastilles';

/** Les photos d'un meuble, ses couleurs et les boutons pour le demander ou le garder. */
export function Fiche({ m }: { m: MeubleAvecPhotos }) {
  const { couleurDe, estChoisi, basculer } = useBoutique();
  const couleur = couleurDe(m), photos = m.photos[couleur]!;
  const piste = useRef<HTMLDivElement>(null);
  const [numero, setNumero] = useState(0);
  useEffect(() => { piste.current!.scrollTo({ left: 0, behavior: 'instant' }); }, [couleur]);

  const aller = (n: number) => { const p = piste.current!; p.scrollTo({ left: ((n + photos.length) % photos.length) * p.clientWidth }); };
  return (
    <div className="large fiche">
      <div className="galerie">
        <ViewTransition name={`meuble-${m.id}`} share="photo" default="none">
          <div className="defile">
            <div className="piste" ref={piste} tabIndex={0} role="group" aria-label={`Photos de ${m.nom}`} onScroll={e => setNumero(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
              {photos.map((src, i) => (
                <div key={src} className={`change ${i ? '' : 'face'}`}><Image src={src} alt={`${m.nom}, ${nomCouleur(couleur).toLowerCase()}, photo ${i + 1}`} width={1000} height={800} sizes="(max-width:960px) 100vw, 700px" loading={i ? 'lazy' : 'eager'} /></div>
              ))}
            </div>
            {photos.length > 1 && <><Fleche pas={-1} nom="Photo précédente" onClick={() => aller(numero - 1)} /><Fleche pas={1} nom="Photo suivante" onClick={() => aller(numero + 1)} /></>}
          </div>
        </ViewTransition>
        {photos.length > 1 && <div className="vignettes">
          {photos.map((src, i) => <button key={src} aria-pressed={i === numero} aria-label={`Photo ${i + 1}`} onClick={() => aller(i)}><Image src={src} alt="" width={200} height={160} sizes="180px" /></button>)}
        </div>}
      </div>
      <div className="infos">
        <div><h1>{m.nom}</h1><p className="sous">{m.type}</p></div>
        <div><p><b>Couleur :</b> <span id="couleur">{nomCouleur(couleur)}</span></p><Pastilles m={m} /></div>
        <p><b>Matière :</b> {m.matiere.toLowerCase()}</p>
        <BoutonWhatsapp message={messageMeuble(m, couleur)}>Demander sur WhatsApp</BoutonWhatsapp>
        <button className="contour" id="choix" aria-pressed={estChoisi(m)} onClick={() => { if (basculer(m)) envoler(piste.current!.querySelector('img')); }}>{estChoisi(m) ? 'Dans ma sélection' : 'Ajouter à ma sélection'}</button>
      </div>
    </div>
  );
}
