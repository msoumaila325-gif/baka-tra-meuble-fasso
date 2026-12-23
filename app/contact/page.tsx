import { Fil } from '@/composants/Fil';
import { BoutonWhatsapp } from '@/composants/Liens';
import { question } from '@/lib/whatsapp';

export const metadata = { title: 'Contact' };

export default function PageContact() {
  return (
    <><Fil ici="Contact" /><section className="large" style={{ paddingBottom: 72 }}><h1>Parlons de vos meubles</h1>
      <div className="trois">
        <div><h3>Choisissez</h3><p>Ouvrez un meuble, faites défiler ses photos et touchez la couleur qui vous plaît.</p></div>
        <div><h3>Gardez vos préférés</h3><p>Le cœur ajoute le meuble à votre sélection, dans la couleur affichée.</p></div>
        <div><h3>Écrivez-nous</h3><p>WhatsApp s’ouvre avec le nom et la couleur de chaque meuble déjà écrits.</p></div>
      </div>
      <p style={{ marginTop: 32 }}><BoutonWhatsapp message={question()}>Ouvrir WhatsApp</BoutonWhatsapp></p></section></>
  );
}
