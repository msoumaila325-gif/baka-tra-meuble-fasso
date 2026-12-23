'use client';

import Image from 'next/image';
import { useRef, ViewTransition } from 'react';
import { envoler } from '@/lib/animations';
import { photo } from '@/lib/photos';
import type { MeubleAvecPhotos } from '@/lib/types';
import { lienWhatsapp, messageMeuble } from '@/lib/whatsapp';
import { useBoutique } from './Boutique';
import { Coeur } from './Icones';
import { LienMeuble } from './Liens';
import { Pastilles } from './Pastilles';

const TAILLES = '(max-width:640px) 66vw, (max-width:960px) 46vw, 300px';

export function Carte({ m }: { m: MeubleAvecPhotos }) {
  const { couleurDe, estChoisi, basculer } = useBoutique();
  const image = useRef<HTMLImageElement>(null);
  const c = couleurDe(m);
  return (
    <article className="carte" data-carte={m.id}>
      <ViewTransition name={`meuble-${m.id}`} share="photo" default="none">
        <LienMeuble className="vue" id={m.id} tabIndex={-1} aria-hidden="true">
          <Image ref={image} className="un" src={photo(m, c)} alt="" width={500} height={400} sizes={TAILLES} />
          <Image className="deux" src={photo(m, c, 2)} alt="" width={500} height={400} sizes={TAILLES} />
        </LienMeuble>
      </ViewTransition>
      {m.nouveau && <span className="badge">Nouveau</span>}
      <button className="coeur" aria-pressed={estChoisi(m)} aria-label={`Ajouter ${m.nom} à ma sélection`} onClick={() => { if (basculer(m)) envoler(image.current); }}><Coeur /></button>
      <div className="corps">
        <h3><LienMeuble id={m.id}>{m.nom}</LienMeuble></h3>
        <p className="sous">{m.type}</p>
        <Pastilles m={m} />
        <a className="doux" href={lienWhatsapp(messageMeuble(m, c))} target="_blank" rel="noopener" aria-label={`Demander ${m.nom} sur WhatsApp`}>Demander<span> sur WhatsApp</span></a>
      </div>
    </article>
  );
}

export const Grille = ({ meubles }: { meubles: MeubleAvecPhotos[] }) => (
  <div className="grille" data-suite>{meubles.map(m => <Carte key={m.id} m={m} />)}</div>
);
