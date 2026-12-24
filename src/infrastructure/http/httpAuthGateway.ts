import {isUser, type AuthGateway} from '@/domain/auth';
import {ValidationError} from '@/domain/validation';
import type {HttpClient} from '@/infrastructure/http/httpClient';
import {createUserSession} from '@/infrastructure/userSession';

/**
 * Sambungan login ke REST API. `request` harus klien tanpa onUnauthorized,
 * supaya 401 karena kata sandi salah tampil sebagai pesan, bukan memuat ulang halaman.
 */
export function createHttpAuthGateway(request: HttpClient, storage: Storage): AuthGateway {
  const session = createUserSession(storage);

  return {
    currentUser: session.read,
    async signIn(email, password) {
      const result = await request<{token?: unknown; user?: unknown}>('POST', '/auth/login', {email, password}).catch((error) => {
        // Halaman masuk hanya menampilkan satu pesan.
        if (error instanceof ValidationError) throw new Error(Object.values(error.errors).join(' '));
        throw error;
      });
      if (typeof result?.token !== 'string' || !isUser(result.user)) {
        throw new Error('Respons login dari server tidak dikenali.');
      }
      session.start(result.user, result.token);
      return result.user;
    },
    signOut() {
      // Klien membaca token saat dipanggil, jadi sesi aman dihapus sesudahnya.
      if (session.token()) void request('POST', '/auth/logout').catch(() => {});
      session.clear();
    },
  };
}
