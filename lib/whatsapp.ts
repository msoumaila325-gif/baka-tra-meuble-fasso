import { REGLAGES } from '@/contenu/reglages';
import { nomCouleur } from './photos';
import type { Couleur, MeubleAvecPhotos } from './types';

type Ligne = { nom: string; couleur: Couleur };
const ligne = ({ nom, couleur }: Ligne) => `${nom}, couleur ${nomCouleur(couleur).toLowerCase()}`;

export const lienWhatsapp = (texte: string) => `https://wa.me/${REGLAGES.whatsapp}?text=${encodeURIComponent(texte)}`;
export const question = (texte = '') => `Bonjour ${REGLAGES.nom}, ${texte.trim() || 'j’ai une question.'}`;
export const messageMeuble = (m: MeubleAvecPhotos, couleur: Couleur) => `Bonjour ${REGLAGES.nom}, je suis intéressé(e) par : ${ligne({ nom: m.nom, couleur })}.`;
export const messageListe = (liste: Ligne[]) => `Bonjour ${REGLAGES.nom}, voici ma sélection :\n${liste.map(l => `- ${ligne(l)}`).join('\n')}`;
