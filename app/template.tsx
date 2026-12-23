import { ViewTransition, type ReactNode } from 'react';
import { Apparitions } from '@/composants/Apparitions';

/** Refait à chaque changement de page : le fondu et les apparitions repartent. */
export default function Page({ children }: { children: ReactNode }) {
  return <ViewTransition enter="page" exit="page" default="none"><Apparitions>{children}</Apparitions></ViewTransition>;
}
