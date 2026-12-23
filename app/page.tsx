import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Ambiance } from '@/composants/Ambiance';
import { Hero } from '@/composants/Hero';
import { Ecrit, Picto, type NomPicto } from '@/composants/Icones';
import { Bouton, LienMeuble } from '@/composants/Liens';
import { Nouveautes } from '@/composants/Nouveautes';
import { Question } from '@/composants/Question';
import { AMBIANCE, EN_SITUATION, IDEES } from '@/contenu/accueil';
import { CATEGORIES, MATIERES, PIECES } from '@/contenu/rayons';
import { REGLAGES } from '@/contenu/reglages';
import { chargerMeubles, trouverMeuble } from '@/lib/meubles';
import { photo } from '@/lib/photos';
import type { Vue } from '@/lib/types';

const vue = ([id, couleur]: Vue, n = 2) => photo(trouverMeuble(id), couleur, n);
const Tete = ({ sur, titre, children }: { sur: string; titre: string; children?: ReactNode }) => (
  <div className="entete" data-entree><div><p className="sur">{sur}</p><h2>{titre}</h2></div>{children}</div>
);
const Photos = ({ classe, vues }: { classe: string; vues: Vue[] }) => (
  <div className={classe} data-suite>
    {vues.map(v => <LienMeuble key={v.join()} id={v[0]} couleur={v[1]} aria-label={trouverMeuble(v[0]).nom}><Image src={vue(v)} alt="" width={400} height={400} sizes="(max-width:640px) 50vw, 210px" /></LienMeuble>)}
  </div>
);

const ATOUTS: [NomPicto, string, string][] = [
  ['maison', 'Toute la maison', 'Du salon au bureau'], ['couleurs', 'Plusieurs couleurs', 'À voir directement en photo'],
  ['photo', 'Des photos de près', 'La pièce, le détail, la matière'], ['message', 'Simple à demander', 'On en parle sur WhatsApp']
];
const GESTES: [NomPicto, string][] = [['photo', 'Faites défiler les photos'], ['couleurs', 'Touchez une couleur'], ['coeur', 'Gardez vos préférés'], ['message', 'Envoyez-les sur WhatsApp']];
const COLLECTIONS = [
  { piece: PIECES[0], sur: 'La collection salon', titre: 'Un salon clair et moderne', texte: 'Canapés, fauteuils et tables basses.', bouton: 'Voir le salon' },
  { piece: PIECES[1], sur: 'L’essentiel de la chambre', titre: 'Une chambre calme et élégante', texte: 'Lits, chevets, commodes et armoires.', bouton: 'Voir la chambre' }
];
const BAS = { paddingBottom: 'clamp(40px,6vw,80px)' };

export default function Accueil() {
  const meubles = chargerMeubles();
  return (
    <>
      <h1 className="cache">{REGLAGES.nom}</h1>
      <Hero />
      <section className="atouts"><ul className="large" data-suite>{ATOUTS.map(([p, t, x]) => <li key={p}><Picto nom={p} /><div><b>{t}</b><span>{x}</span></div></li>)}</ul></section>

      <section className="large bande">
        <Tete sur="Par meuble" titre="Trouvez le meuble qu’il vous faut"><Bouton href="/catalogue" classe="fin">Tout voir</Bouton></Tete>
        <div className="ronds" data-suite>{CATEGORIES.map(c => <Link key={c.id} href={`/${c.id}`}><span><Image src={vue(c.photo)} alt="" width={300} height={300} sizes="(max-width:960px) 40vw, 260px" /></span>{c.nom}</Link>)}</div>
        <div className="duo" data-suite>
          {COLLECTIONS.map(c => (
            <article key={c.piece.id} className="fondu"><Image src={vue(c.piece.photo)} alt="" width={1200} height={1200} sizes="(max-width:640px) 70vw, 420px" />
              <div><p className="sur">{c.sur}</p><h3>{c.titre}</h3><p>{c.texte}</p><Bouton href={`/${c.piece.id}`}>{c.bouton}</Bouton></div></article>
          ))}
        </div>
      </section>

      <Nouveautes meubles={meubles.filter(m => m.nouveau)} />

      <section className="trio">
        <div className="glisse"><Image src={vue(['niono', 'noyer'])} alt="Table à manger Niono avec des chaises jaunes" data-parallaxe width={1200} height={1200} sizes="(max-width:640px) 100vw, 45vw" /></div>
        <div className="dit" data-entree><p className="sur">La salle à manger</p><h2>Le plaisir de manger ensemble</h2><p>Des tables pour six ou huit personnes et des chaises pour les accompagner.</p><Bouton href="/tables">Voir les tables</Bouton></div>
        <div className="gestes"><h2>Choisir, c’est simple</h2><ol data-suite>{GESTES.map(([p, t]) => <li key={p}><Picto nom={p} />{t}</li>)}</ol></div>
      </section>
      <section className="large matieres" aria-label="Matières" data-suite>
        {MATIERES.map(x => {
          const n = meubles.filter(m => m.matiere === x.nom).length;
          return <Link key={x.id} href={`/${x.id}`}><Image src={vue(x.photo, 4)} alt="" width={96} height={96} /><b>{x.nom}</b><span>{n} modèle{n > 1 && 's'}</span></Link>;
        })}
      </section>

      <section className="idees">
        <div className="glisse"><Image src={vue(['bougouni', 'gris'])} alt="Fauteuil Bougouni gris près d’un mur bleu" data-parallaxe width={1200} height={1200} sizes="(max-width:640px) 100vw, 45vw" /></div>
        <div className="dit" data-entree><p className="sur">Des idées pour chez vous</p><h2>Un seul meuble peut changer la pièce</h2><p>Regardez nos meubles installés dans une pièce.</p><Bouton href="/inspirations">Voir les idées</Bouton></div>
        <Photos classe="quatre" vues={IDEES} />
        <Ecrit>{'Chez vous,\nà votre\ngoût'}</Ecrit>
      </section>

      <section className="large bande"><Tete sur="Essayez" titre="Changez la couleur, regardez la pièce" /><Ambiance m={trouverMeuble(AMBIANCE)} /></section>

      <section className="large" style={BAS}>
        <Tete sur="Dans la maison" titre="Nos meubles en situation"><Bouton href="/inspirations" classe="fin">Toutes les photos</Bouton></Tete>
        <Photos classe="six" vues={EN_SITUATION} />
      </section>

      <section className="mot fondu"><Image src={vue(['nioro', 'noyer'])} alt="" width={1200} height={1200} sizes="(max-width:640px) 100vw, 46vw" />
        <div className="large"><div data-entree><h2>Une question sur un meuble&nbsp;?</h2><p>Écrivez-la ici, elle s’ouvre dans WhatsApp.</p><Question /></div></div></section>
    </>
  );
}
