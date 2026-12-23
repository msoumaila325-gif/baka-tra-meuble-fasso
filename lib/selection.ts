/* La sélection du visiteur, gardée dans son navigateur même après fermeture. */
const CLE = 'bt-selection';
let memoire = '[]'; // utilisée si le navigateur refuse de garder des données (navigation privée)
const abonnes = new Set<() => void>();

export const lireSelection = () => { try { return localStorage.getItem(CLE) ?? '[]'; } catch { return memoire; } };

export function ecrireSelection(texte: string) {
  memoire = texte;
  try { localStorage.setItem(CLE, texte); } catch { /* on garde la version en mémoire */ }
  abonnes.forEach(prevenir => prevenir());
}

/** Prévient aussi quand la sélection change dans un autre onglet. */
export function suivreSelection(prevenir: () => void) {
  abonnes.add(prevenir); addEventListener('storage', prevenir);
  return () => { abonnes.delete(prevenir); removeEventListener('storage', prevenir); };
}
