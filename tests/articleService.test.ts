import {describe, expect, it} from 'vitest';
import {createArticleService} from '@/application/articleService';
import type {Article, ArticleDraft} from '@/domain/article';
import {ValidationError} from '@/domain/validation';
import {seedCategories} from '@/infrastructure/seed';
import {createStorageCollection} from '@/infrastructure/storageCollection';
import {memory} from './memory';

const draft: ArticleDraft = {title: 'Halo', slug: 'halo', category: 'Panduan', body: '', status: 'draft'};
const query = {search: '', status: 'all', page: 1, pageSize: 10} as const;
const setup = () => {
  let n = 0;
  return createArticleService(
    createStorageCollection<Article>(memory(), 'a', []),
    createStorageCollection(memory(), 'c', seedCategories),
    () => String(++n),
  );
};

describe('articleService', () => {
  it('menyimpan, memfilter, dan menghapus', async () => {
    const service = setup();
    const saved = await service.save(draft);
    expect((await service.list({...query, search: 'hal'})).total).toBe(1);
    expect((await service.list({...query, status: 'published'})).total).toBe(0);
    await service.remove(saved.id);
    expect((await service.list(query)).total).toBe(0);
  });

  it('menolak slug ganda dan artikel terbit tanpa isi', async () => {
    const service = setup();
    await service.save(draft);
    await expect(service.save(draft)).rejects.toBeInstanceOf(ValidationError);
    await expect(service.save({...draft, slug: 'lain', status: 'published'})).rejects.toMatchObject({
      errors: {body: expect.any(String)},
    });
  });

  it('boleh menyimpan ulang artikel yang sama, dan menjepit halaman', async () => {
    const service = setup();
    const saved = await service.save(draft);
    await service.save({...draft, title: 'Baru'}, saved.id);
    expect(await service.list({...query, page: 9})).toMatchObject({total: 1, page: 1});
  });
});
