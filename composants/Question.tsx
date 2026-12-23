'use client';

import { useRef, useState } from 'react';
import { lienWhatsapp, question } from '@/lib/whatsapp';
import { Whatsapp } from './Icones';

/** Le visiteur écrit sa question ; elle s'ouvre dans WhatsApp. */
export function Question() {
  const [texte, setTexte] = useState('');
  const lien = useRef<HTMLAnchorElement>(null);
  return (
    <div className="ecrire">
      <label className="cache" htmlFor="mot">Votre question</label>
      <input id="mot" type="text" placeholder="Votre question" autoComplete="off" value={texte} onChange={e => setTexte(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') lien.current!.click(); }} />
      <a ref={lien} id="mot-wa" className="plein wa" href={lienWhatsapp(question(texte))} target="_blank" rel="noopener"><Whatsapp />Écrire sur WhatsApp</a>
    </div>
  );
}
