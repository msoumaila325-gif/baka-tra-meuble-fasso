'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { COULEURS } from '@/contenu/couleurs';
import { UNE } from '@/contenu/accueil';
import { PIECES } from '@/contenu/rayons';
import { useBoutique } from './Boutique';
import { Ecrit, Fleche, Lecture, Pause } from './Icones';
import { Bouton } from './Liens';

/** Les grandes photos de l'accueil. La barre qui se remplit donne le rythme : à la fin, photo suivante. */
export function Hero() {
  const { meubles } = useBoutique();
  const [numero, setNumero] = useState(0), [pause, setPause] = useState(false);
  const depart = useRef(0);
  const avancer = (pas: number) => setNumero(n => (n + pas + UNE.length) % UNE.length);
  const actif = (i: number) => (i === numero ? 'actif' : '');
  const chiffres = [[meubles.length, 'modèles'], [Object.keys(COULEURS).length, 'couleurs'], [PIECES.length, 'pièces']] as const;
  return (
    <section className={`hero${pause ? ' pause' : ''}`} aria-label="À la une"
      onAnimationEnd={e => { if (e.animationName === 'remplit') avancer(1); }}
      onTouchStart={e => { depart.current = e.touches[0].clientX; }}
      onTouchEnd={e => { const dx = e.changedTouches[0].clientX - depart.current; if (Math.abs(dx) > 45) avancer(dx < 0 ? 1 : -1); }}>
      <div className="plans">
        {UNE.map((u, i) => (
          <div key={u.photo} className={`plan ${actif(i)}`}>
            <div className="cadre">
              <Image src={`/images/scenes/${u.photo}`} alt={u.description} width={1680} height={1200} sizes="(max-width:640px) 100vw, 66vw" loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'} />
              <Ecrit>{u.mot}</Ecrit>
            </div>
            <div className="large"><div className="titres">
              <p className="sur">{u.sur}</p><h2>{u.titre}</h2><p>{u.texte}</p><Bouton href={u.lien}>{u.bouton}</Bouton>
              <dl className="chiffres">{chiffres.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
            </div></div>
          </div>
        ))}
      </div>
      <div className="reperes">
        <div>{UNE.map((u, i) => <button key={u.photo} data-plan={i} className={actif(i)} aria-label={`Photo ${i + 1}`} onClick={() => setNumero(i)}>{String(i + 1).padStart(2, '0')}<span><i /></span></button>)}</div>
        <div>
          <button className="rond" id="pause" aria-label={pause ? 'Reprendre le défilement' : 'Arrêter le défilement'} onClick={() => setPause(!pause)}>{pause ? <Lecture /> : <Pause />}</button>
          <Fleche pas={-1} nom="Photo précédente" onClick={() => avancer(-1)} /><Fleche pas={1} nom="Photo suivante" onClick={() => avancer(1)} />
        </div>
      </div>
    </section>
  );
}
