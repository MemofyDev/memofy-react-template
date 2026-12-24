import type {AuthGateway, User} from '@/domain/auth';
import {ROLES} from '@/domain/member';
import {isEmail} from '@/domain/validation';
import {createUserSession} from '@/infrastructure/userSession';

/** HANYA DEMO: menerima email apa pun dengan kata sandi >= 8 karakter. */
export function createDemoAuthGateway(storage: Storage): AuthGateway {
  const session = createUserSession(storage);

  return {
    hint: 'Mode demo: email apa pun, kata sandi minimal 8 karakter. Awali email dengan "editor@" atau "author@" untuk mencoba peran itu.',
    currentUser: session.read,
    async signIn(email, password) {
      if (!isEmail(email) || password.length < 8) {
        throw new Error('Email tidak valid atau kata sandi kurang dari 8 karakter.');
      }
      const name = email.split('@')[0];
      const user: User = {email, name, role: ROLES.find((role) => role === name) ?? 'admin'};
      session.start(user);
      return user;
    },
    signOut: session.clear,
  };
}
