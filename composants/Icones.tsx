/* Tous les dessins du site. */
const PICTOS = {
  maison: <><path d="M3 11l9-8 9 8M5.500 9.500V20h13V9.500M10 20v-6h4v6"/></>,
  couleurs: <><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 1.900-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 12.500h.01M9.500 8h.01M14.500 8h.01"/></>,
  photo: <><path d="M4 7.500h3.500L9 5h6l1.500 2.500H20V19H4z"/><circle cx="12" cy="13" r="3.500"/></>,
  message: <><path d="M4 5h16v11.500H10L5.500 20v-3.500H4zM8.500 9.500h7M8.500 12.500h4"/></>,
  coeur: <><path d="M12 20C6 15.500 3 12 3 8.500 3 6 5 4 7.300 4c2 0 3.700 1.200 4.700 3.200C13 5.200 14.700 4 16.700 4 19 4 21 6 21 8.500c0 3.500-3 7-9 11.500z"/></>
};
export type NomPicto = keyof typeof PICTOS;
export const Picto = ({ nom }: { nom: NomPicto }) => <svg className="picto" viewBox="0 0 24 24" aria-hidden="true">{PICTOS[nom]}</svg>;

export const Suite = () => <svg className="suite" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
export const Loupe = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16 16l5 5" /></svg>;
export const Coeur = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 2.5 12 2.5 8.4 2.5 5.500 4.700 3.500 7.300 3.500c2 0 3.700 1.100 4.700 3 1-1.900 2.700-3 4.700-3 2.600 0 4.800 2 4.800 4.900 0 3.600-2.500 7.200-9.500 12.100z" /></svg>;
export const Whatsapp = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-3.400-1-5.900-4.200-6.300-4.800-.4-.6-1.200-1.700-1.200-3s.7-1.900.9-2.200c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200 0 .4-.1.500l-.5.600c-.2.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.2.100.4.100.5-.1l.8-1c.2-.2.400-.2.600-.1l2 .9c.3.200.5.200.5.400.1.100.1.600-.2 1z" /></svg>;
export const Pause = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>;
export const Lecture = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>;

/** Bouton rond avec une flèche, vers la gauche (-1) ou la droite (1). */
export const Fleche = ({ pas, nom, onClick }: { pas: -1 | 1; nom: string; onClick: () => void }) => (
  <button className={`fleche ${pas < 0 ? 'av' : 'ap'}`} aria-label={nom} onClick={onClick}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={pas < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
  </button>
);

/** Quelques mots écrits à la main, qui se tracent à l'écran. */
export const Ecrit = ({ children }: { children: string }) => (
  <p className="ecrit" data-ecrit>{children}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C6 15.500 3 12 3 8.500 3 6 5 4 7.300 4c2 0 3.700 1.200 4.700 3.200C13 5.200 14.700 4 16.700 4 19 4 21 6 21 8.500c0 3.500-3 7-9 11.500z" /></svg></p>
);
