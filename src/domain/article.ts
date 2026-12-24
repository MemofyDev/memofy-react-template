import {SLUG_PATTERN, type FieldErrors} from '@/domain/validation';

export const ARTICLE_STATUSES = ['draft', 'published'] as const;
export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];

export interface ArticleDraft {
  title: string;
  slug: string;
  category: string;
  body: string;
  status: ArticleStatus;
}

export interface Article extends ArticleDraft {
  id: string;
  updatedAt: string; // ISO 8601
}

export type ArticleErrors = FieldErrors<ArticleDraft>;

export function validateArticle(draft: ArticleDraft): ArticleErrors {
  const errors: ArticleErrors = {};
  if (!draft.title.trim()) errors.title = 'Judul wajib diisi.';
  if (!SLUG_PATTERN.test(draft.slug)) {
    errors.slug = 'Slug hanya huruf kecil, angka, dan tanda hubung.';
  }
  if (!draft.category.trim()) errors.category = 'Kategori wajib diisi.';
  if (draft.status === 'published' && !draft.body.trim()) {
    errors.body = 'Artikel terbit harus punya isi.';
  }
  return errors;
}

/** Port: diimplementasikan di infrastructure. */
export interface ArticleRepository {
  findAll(): Promise<Article[]>;
  findById(id: string): Promise<Article | null>;
  save(article: Article): Promise<void>;
  delete(id: string): Promise<void>;
}
