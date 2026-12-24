import type {AuthGateway, User} from '@/domain/auth';
import {isEmail} from '@/domain/validation';

const KEY = 'cms.user';

/** HANYA DEMO: menerima email apa pun dengan kata sandi >= 8 karakter. Ganti sebelum produksi. */
export function createDemoAuthGateway(storage: Storage): AuthGateway {
  return {
    currentUser() {
      const raw = storage.getItem(KEY);
      try {
        return raw ? (JSON.parse(raw) as User) : null;
      } catch {
        storage.removeItem(KEY); // data rusak: anggap belum masuk
        return null;
      }
    },
    async signIn(email, password) {
      if (!isEmail(email) || password.length < 8) {
        throw new Error('Email tidak valid atau kata sandi kurang dari 8 karakter.');
      }
      const user = {email, name: email.split('@')[0]};
      storage.setItem(KEY, JSON.stringify(user));
      return user;
    },
    signOut: () => storage.removeItem(KEY),
  };
}
