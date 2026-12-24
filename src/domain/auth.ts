import {ROLES, type Role} from '@/domain/member';

export interface User {
  name: string;
  email: string;
  role: Role;
}

/** Port: diimplementasikan di infrastructure. */
export interface AuthGateway {
  /** Petunjuk di halaman masuk (dipakai mode demo). */
  hint?: string;
  currentUser(): User | null;
  signIn(email: string, password: string): Promise<User>;
  signOut(): void;
}

/** Memeriksa data dari luar (storage, API) sebelum dipercaya sebagai User. */
export function isUser(value: unknown): value is User {
  const user = value as User | null;
  return typeof user?.name === 'string' && typeof user.email === 'string' && ROLES.includes(user.role);
}

// Hanya mengatur tampilan. Otorisasi sebenarnya wajib ditegakkan di server.
const EDITOR_DENIED = ['/users', '/settings'];
const AUTHOR_ALLOWED = ['/', '/articles', '/media', '/tasks'];

export function canAccess(role: Role, path: string): boolean {
  // Huruf kecil: React Router mencocokkan route tanpa membedakan kapital.
  const section = `/${path.toLowerCase().split('/')[1] ?? ''}`;
  if (role === 'admin') return true;
  if (role === 'editor') return !EDITOR_DENIED.includes(section);
  return AUTHOR_ALLOWED.includes(section);
}
