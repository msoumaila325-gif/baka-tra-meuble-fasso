'use client';

import { useEffect, useRef, useState } from 'react';
import { COULEURS } from '@/contenu/couleurs';
import type { Couleur, MeubleAvecPhotos } from '@/lib/types';
import { useBoutique } from './Boutique';
import { Grille } from './Carte';
import { teinte } from './Pastilles';

type Matiere = MeubleAvecPhotos['matiere'];
type Filtre = { couleurs: Couleur[]; matieres: Matiere[] };
const VIERGE: Filtre = { couleurs: [], matieres: [] };
const basculer = <T,>(liste: T[], x: T) => (liste.includes(x) ? liste.filter(y => y !== x) : [...liste, x]);

/** La liste des meubles et ses filtres. */
export function Catalogue({ meubles }: { meubles: MeubleAvecPhotos[] }) {
  const { couleurDe, choisirCouleur } = useBoutique();
  const [filtre, setFiltre] = useState(VIERGE);
  const details = useRef<HTMLDetailsElement>(null);
  // Les filtres sont ouverts sur grand écran, repliés sur téléphone.
  useEffect(() => { details.current!.open = matchMedia('(min-width:961px)').matches; }, []);

  const parCouleur = (m: MeubleAvecPhotos, f = filtre) => !f.couleurs.length || m.couleurs.some(c => f.couleurs.includes(c));
  const parMatiere = (m: MeubleAvecPhotos, f = filtre) => !f.matieres.length || f.matieres.includes(m.matiere);
  const liste = meubles.filter(m => parCouleur(m) && parMatiere(m));
  const couleurs = (Object.keys(COULEURS) as Couleur[]).filter(c => meubles.some(m => m.couleurs.includes(c)));
  const matieres = [...new Set(meubles.map(m => m.matiere))].sort();

  const appliquer = (f: Filtre) => {
    setFiltre(f);
    // Un filtre de couleur montre directement le meuble dans cette couleur.
    if (f.couleurs.length) for (const m of meubles) {
      const voulue = m.couleurs.find(c => f.couleurs.includes(c));
      if (voulue && !f.couleurs.includes(couleurDe(m))) choisirCouleur(m.id, voulue);
    }
  };
  return (
    <div className="large liste">
      <details className="filtres" ref={details}><summary>Filtrer</summary><form>
        <fieldset><legend>Couleur</legend>
          {couleurs.map(c => <label key={c} className="coche"><input type="checkbox" value={c} checked={filtre.couleurs.includes(c)} onChange={() => appliquer({ ...filtre, couleurs: basculer(filtre.couleurs, c) })} /><i style={teinte(c)} />{COULEURS[c].nom}<small>{meubles.filter(m => parMatiere(m) && m.couleurs.includes(c)).length}</small></label>)}
        </fieldset>
        {matieres.length > 1 && <fieldset><legend>Matière</legend>
          {matieres.map(x => <label key={x} className="coche"><input type="checkbox" value={x} checked={filtre.matieres.includes(x)} onChange={() => appliquer({ ...filtre, matieres: basculer(filtre.matieres, x) })} />{x}<small>{meubles.filter(m => parCouleur(m) && m.matiere === x).length}</small></label>)}
        </fieldset>}
      </form></details>
      <div>
        <p id="nb" aria-live="polite" style={{ marginBottom: 16, fontWeight: 650 }}>{liste.length} meuble{liste.length > 1 && 's'}</p>
        {liste.length ? <Grille meubles={liste} />
          : <div className="vide"><h2>Aucun meuble ne correspond</h2><p>Enlevez une couleur ou une matière.</p><button className="plein" onClick={() => setFiltre(VIERGE)}>Effacer les filtres</button></div>}
      </div>
    </div>
  );
}
