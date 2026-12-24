import {
  validateArticle,
  type Article,
  type ArticleDraft,
  type ArticleRepository,
  type ArticleStatus,
} from '@/domain/article';
import type {CategoryRepository} from '@/domain/category';
import {assertValid} from '@/domain/validation';

export interface ArticleQuery {
  search: string;
  status: ArticleStatus | 'all';
  page: number;
  pageSize: number;
}

export function createArticleService(
  repository: ArticleRepository,
  categories: Pick<CategoryRepository, 'findAll'>,
  newId: () => string = () => crypto.randomUUID(),
  now: () => Date = () => new Date(),
) {
  const newestFirst = async () =>
    (await repository.findAll()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return {
    // ponytail: filter & paginasi di memori; pindahkan ke port repository saat datanya dari server.
    async list({search, status, page, pageSize}: ArticleQuery) {
      const term = search.trim().toLowerCase();
      const matches = (await newestFirst()).filter(
        (a) => (status === 'all' || a.status === status) && a.title.toLowerCase().includes(term),
      );
      const lastPage = Math.max(1, Math.ceil(matches.length / pageSize));
      const current = Math.min(page, lastPage);
      return {
        items: matches.slice((current - 1) * pageSize, current * pageSize),
        total: matches.length,
        page: current,
      };
    },

    get: (id: string) => repository.findById(id),

    async save(draft: ArticleDraft, id?: string): Promise<Article> {
      const errors = validateArticle(draft);
      const taken = (await repository.findAll()).some((a) => a.slug === draft.slug && a.id !== id);
      if (taken) errors.slug = 'Slug sudah dipakai artikel lain.';
      if (!errors.category && !(await categories.findAll()).some((c) => c.name === draft.category)) {
        errors.category = 'Kategori tidak terdaftar.';
      }
      assertValid(errors);

      const article = {...draft, id: id ?? newId(), updatedAt: now().toISOString()};
      await repository.save(article);
      return article;
    },

    remove: (id: string) => repository.delete(id),
  };
}

export type ArticleService = ReturnType<typeof createArticleService>;
