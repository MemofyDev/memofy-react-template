import {isUser, type User} from '@/domain/auth';

const USER_KEY = 'cms.user';
export const TOKEN_KEY = 'cms.token';

/** Sesi di Web Storage. Data rusak atau tidak lengkap dianggap belum masuk. */
export function createUserSession(storage: Storage) {
  const clear = () => {
    storage.removeItem(USER_KEY);
    storage.removeItem(TOKEN_KEY);
  };

  return {
    clear,
    read(): User | null {
      const raw = storage.getItem(USER_KEY);
      if (!raw) return null;
      try {
        const user: unknown = JSON.parse(raw);
        if (isUser(user)) return user;
      } catch {
        // jatuh ke clear()
      }
      clear();
      return null;
    },
    token: () => storage.getItem(TOKEN_KEY),
    start(user: User, token?: string) {
      storage.setItem(USER_KEY, JSON.stringify(user));
      if (token) storage.setItem(TOKEN_KEY, token);
    },
  };
}
