'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type MouseEvent, type PointerEvent } from 'react';
import { CATEGORIES, PIECES } from '@/contenu/rayons';
import { REGLAGES } from '@/contenu/reglages';
import { nomCouleur, photo } from '@/lib/photos';
import type { MeubleAvecPhotos } from '@/lib/types';
import { useBoutique } from './Boutique';
import { Coeur, Loupe } from './Icones';
import { LienMeuble } from './Liens';

type Rayon = 'meubles' | 'pieces';
const LARGE = '(min-width:961px)';
const estLarge = () => matchMedia(LARGE).matches;

export function Entete() {
  const { meubles, selection } = useBoutique();
  const chemin = usePathname(), router = useRouter();
  const [rayon, setRayon] = useState<Rayon | null>(null);
  const [menu, setMenu] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const [texte, setTexte] = useState('');
  const entete = useRef<HTMLElement>(null), nav = useRef<HTMLElement>(null);
  const attente = useRef<ReturnType<typeof setTimeout>>(undefined);

  const fermer = () => { clearTimeout(attente.current); setRayon(null); setMenu(false); setRecherche(false); setTexte(''); };
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);
  useEffect(() => {
    const dehors = (e: Event) => { if (!entete.current!.contains(e.target as Node)) fermer(); };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Le clavier revient sur le bouton qui avait ouvert le panneau.
      entete.current!.querySelector<HTMLElement>('.rayon.ouvert > button, #ouvrir[aria-expanded=true], #loupe[aria-expanded=true]')?.focus();
      fermer();
    };
    const taille = matchMedia(LARGE);
    document.addEventListener('click', dehors); document.addEventListener('keydown', touche); taille.addEventListener('change', fermer); addEventListener('popstate', fermer);
    return () => { document.removeEventListener('click', dehors); document.removeEventListener('keydown', touche); taille.removeEventListener('change', fermer); removeEventListener('popstate', fermer); };
  }, []);

  const survol = (e: PointerEvent, cible: Rayon | null) => {
    if (e.pointerType !== 'mouse' || !estLarge()) return;
    clearTimeout(attente.current);
    attente.current = setTimeout(() => setRayon(cible), cible ? (rayon ? 60 : 160) : 220);
  };
  const clicRayon = (e: MouseEvent, id: Rayon, lien: string) => {
    // À la souris le survol ouvre déjà le menu : le clic mène à la page.
    const souris = (e.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse';
    if (souris && estLarge()) { fermer(); router.push(lien); }
    else setRayon(rayon === id ? null : id);
  };
  const quitter = (e: FocusEvent) => { if (estLarge() && e.relatedTarget && !nav.current!.contains(e.relatedTarget)) setRayon(null); };

  const id = chemin.slice(1);
  const actif: Rayon | '' = PIECES.some(p => p.id === id) ? 'pieces' : id === 'catalogue' || id.startsWith('meuble/') || CATEGORIES.some(c => c.id === id) ? 'meubles' : '';
  const lien = (href: string, nom: string) => <Link href={href} aria-current={chemin === href ? 'page' : undefined}>{nom}</Link>;
  const bouton = (nom: string, cible: Rayon, href: string) => (
    <button aria-expanded={rayon === cible} aria-current={actif === cible ? 'page' : undefined} onClick={e => clicRayon(e, cible, href)}>{nom}</button>
  );
  const classe = (cible: Rayon) => `rayon${rayon === cible ? ' ouvert' : ''}`;

  return (
    <>
      {/* Un clic sur le lien de la page déjà ouverte referme aussi les panneaux. */}
      <header ref={entete} onClick={e => { if ((e.target as Element).closest('a')) fermer(); }}>
        <div className="large tete">
          <Link className="marque" href="/" aria-label={`${REGLAGES.nom}, accueil`}>
            <Image src="/images/logo/logo.png" width={64} height={64} alt="" loading="eager" />
            <span><b>BAKA-TRA</b><small>MEUBLE FASSO</small></span>
          </Link>
          <nav id="menu" ref={nav} aria-label="Menu principal" className={menu ? 'ouvert' : ''} onBlur={quitter}>
            {lien('/', 'Accueil')}
            <div className={classe('meubles')} onPointerEnter={e => survol(e, 'meubles')} onPointerLeave={e => survol(e, null)}>
              {bouton('Meubles', 'meubles', '/catalogue')}
              <div className="mega"><div className="large">
                <Link className="tous" href="/catalogue">Tous les meubles</Link>
                <ul className="colonnes">
                  {CATEGORIES.map(c => (
                    <li key={c.id}><Link href={`/${c.id}`}>{c.nom}</Link>
                      <ul>{meubles.filter(m => m.categorie === c.id).map(m => <li key={m.id}><LienMeuble id={m.id}>{m.nom}</LienMeuble></li>)}</ul></li>
                  ))}
                </ul>
              </div></div>
            </div>
            <div className={classe('pieces')} onPointerEnter={e => survol(e, 'pieces')} onPointerLeave={e => survol(e, null)}>
              {bouton('Pièces', 'pieces', '/inspirations')}
              <div className="mega"><div className="large">
                <ul className="vignes">
                  {PIECES.map(p => (
                    <li key={p.id}><Link href={`/${p.id}`}>
                      <Image src={photo(meubles.find(m => m.id === p.photo[0])!, p.photo[1], 2)} alt="" width={400} height={300} sizes="300px" />{p.nom}</Link></li>
                  ))}
                </ul>
              </div></div>
            </div>
            {lien('/nouveautes', 'Nouveautés')}{lien('/inspirations', 'Inspirations')}{lien('/contact', 'Contact')}
          </nav>
          <div className="outils">
            <button className="rond" id="loupe" aria-expanded={recherche} aria-controls="recherche" aria-label="Rechercher" onClick={() => { const oui = !recherche; fermer(); setRecherche(oui); }}><Loupe /></button>
            <Link className="rond" id="vers-selection" href="/selection"><span className="cache">Ma sélection</span><Coeur /><b id="nb-selection">{selection.length}</b></Link>
            <button className="rond" id="ouvrir" aria-expanded={menu} aria-controls="menu" aria-label="Menu" onClick={() => { const oui = !menu; fermer(); setMenu(oui); }}><i /></button>
          </div>
        </div>
        <Recherche ouvert={recherche} texte={texte} ecrire={setTexte} fermer={fermer} />
      </header>
      <div id="voile" className={rayon || menu ? 'vu' : ''} />
    </>
  );
}

/* Sans accents ni majuscules, pour que « canape » trouve « Canapé ». */
const simple = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function Recherche({ ouvert, texte, ecrire, fermer }: { ouvert: boolean; texte: string; ecrire: (t: string) => void; fermer: () => void }) {
  const router = useRouter();
  const { meubles, choisirCouleur } = useBoutique();
  const champ = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ouvert) champ.current!.focus(); }, [ouvert]);

  const mots = simple(texte).split(/\s+/).filter(x => x.length > 1).map(x => x.replace(/s$/, ''));
  const dansNom = (m: MeubleAvecPhotos) => mots.filter(x => simple(m.nom).includes(x)).length; // le nom compte plus que la catégorie
  const trouves = !mots.length ? [] : meubles.filter(m => {
    const tout = simple([m.nom, m.type, m.matiere, CATEGORIES.find(c => c.id === m.categorie)!.nom, ...m.couleurs.map(nomCouleur)].join(' '));
    return mots.every(x => tout.includes(x));
  }).sort((a, b) => dansNom(b) - dansNom(a)).slice(0, 6)
    .map(m => ({ m, couleur: m.couleurs.find(c => mots.includes(simple(nomCouleur(c)))) }));

  const envoyer = (e: FormEvent) => {
    e.preventDefault();
    const premier = trouves[0];
    if (!premier) return;
    if (premier.couleur) choisirCouleur(premier.m.id, premier.couleur);
    fermer();
    router.push(`/meuble/${premier.m.id}`);
  };
  return (
    <form id="recherche" role="search" className={`large${ouvert ? ' ouvert' : ''}`} onSubmit={envoyer}>
      <label className="cache" htmlFor="q">Rechercher un meuble</label>
      <input ref={champ} id="q" type="search" placeholder="Un canapé, une table, une couleur…" autoComplete="off" value={texte} onChange={e => ecrire(e.target.value)} />
      <div id="trouves" aria-live="polite">
        {trouves.map(({ m, couleur }) => (
          <LienMeuble key={m.id} id={m.id} couleur={couleur}>
            <Image src={photo(m, couleur ?? m.couleurs[0])} alt="" width={72} height={58} /><span><b>{m.nom}</b><br /><span className="sous">{m.type}</span></span>
          </LienMeuble>
        ))}
        {mots.length > 0 && !trouves.length && <p>Aucun meuble trouvé.</p>}
      </div>
    </form>
  );
}
