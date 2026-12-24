import {describe, expect, it, vi} from 'vitest';
import {canAccess} from '@/domain/auth';
import {createDemoAuthGateway} from '@/infrastructure/demoAuthGateway';
import {createHttpAuthGateway} from '@/infrastructure/http/httpAuthGateway';
import {createHttpClient} from '@/infrastructure/http/httpClient';

function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  } as Storage;
}

const user = {name: 'Ani', email: 'ani@example.com', role: 'editor'};

function setup(status: number, body: unknown) {
  const storage = memoryStorage();
  const send = vi.fn<typeof fetch>(async () => new Response(JSON.stringify(body), {status}));
  const request = createHttpClient({baseUrl: 'https://api.test', getToken: () => storage.getItem('cms.token'), fetch: send});
  return {storage, send, auth: createHttpAuthGateway(request, storage)};
}

describe('hak akses', () => {
  it('membatasi per peran, tanpa membedakan kapital', () => {
    expect(canAccess('admin', '/users')).toBe(true);
    expect(canAccess('editor', '/categories')).toBe(true);
    expect(canAccess('editor', '/Users')).toBe(false);
    expect(canAccess('author', '/articles/1')).toBe(true);
    expect(canAccess('author', '/')).toBe(true);
    expect(canAccess('author', '/comments')).toBe(false);
  });

  it('menolak sesi tersimpan tanpa peran yang sah', () => {
    const storage = memoryStorage();
    storage.setItem('cms.user', JSON.stringify({...user, role: 'root'}));
    expect(createDemoAuthGateway(storage).currentUser()).toBeNull();
  });
});

describe('login API', () => {
  it('menyimpan token, lalu mengirimnya saat keluar', async () => {
    const {auth, storage, send} = setup(200, {token: 't1', user});
    await auth.signIn(user.email, 'rahasia123');
    expect(auth.currentUser()).toEqual(user);

    auth.signOut();
    expect(send.mock.calls[1][0]).toBe('https://api.test/auth/logout');
    expect(send.mock.calls[1][1]?.headers).toMatchObject({Authorization: 'Bearer t1'});
    expect(storage.getItem('cms.token')).toBeNull();
    expect(auth.currentUser()).toBeNull();
  });

  it('meneruskan pesan server saat ditolak', async () => {
    await expect(setup(401, {message: 'Kata sandi salah.'}).auth.signIn('a@b.co', 'x')).rejects.toThrow('Kata sandi salah.');
    await expect(setup(422, {errors: {email: ['Email tidak terdaftar.']}}).auth.signIn('a@b.co', 'x')).rejects.toThrow(
      'Email tidak terdaftar.',
    );
  });

  it('menolak respons tanpa token', async () => {
    const {auth} = setup(200, {user});
    await expect(auth.signIn(user.email, 'x')).rejects.toThrow('tidak dikenali');
    expect(auth.currentUser()).toBeNull();
  });
});
