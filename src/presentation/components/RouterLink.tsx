import type {ComponentProps} from 'react';
import {Link} from 'react-router';

type Props = Omit<ComponentProps<typeof Link>, 'to'> & {href?: string; to?: ComponentProps<typeof Link>['to']};

/** Menyambungkan semua link Astryx ke react-router. */
export function RouterLink({href, to, ...props}: Props) {
  return <Link {...props} to={to ?? href ?? ''} />;
}
