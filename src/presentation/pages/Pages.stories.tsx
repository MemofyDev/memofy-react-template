import type {Meta, StoryObj} from '@storybook/react-vite';
import {AppRoutes} from '@/presentation/AppRoutes';

const meta = {
  title: 'Halaman',
  component: AppRoutes,
  parameters: {layout: 'fullscreen'},
} satisfies Meta<typeof AppRoutes>;

export default meta;
type Story = StoryObj<typeof meta>;
const at = (route: string): Story => ({parameters: {route}});

export const Masuk: Story = {parameters: {route: '/login', isSignedIn: false}};
export const Dasbor = at('/');
export const Artikel = at('/articles');
export const TulisArtikel = at('/articles/new');
export const Kategori = at('/categories');
export const Media = at('/media');
export const TugasEditorial = at('/tasks');
export const Komentar = at('/comments');
export const Pengguna = at('/users');
export const Pengaturan = at('/settings');
export const TidakDitemukan = at('/tidak-ada');
export const TanpaAkses: Story = {parameters: {route: '/users', role: 'author'}};
