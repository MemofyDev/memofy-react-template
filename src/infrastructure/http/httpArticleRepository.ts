import type {Article, ArticleRepository} from '@/domain/article';
import {HttpError, type HttpClient} from '@/infrastructure/http/httpClient';

/** Contoh adapter REST. Salin pola ini untuk port lain. */
export function createHttpArticleRepository(request: HttpClient): ArticleRepository {
  const path = (id: string) => `/articles/${encodeURIComponent(id)}`;

  return {
    // ponytail: mengambil semua artikel; tambah query ke port saat datanya besar.
    findAll: () => request<Article[]>('GET', '/articles'),
    findById: (id) =>
      request<Article>('GET', path(id)).catch((error) => {
        if (error instanceof HttpError && error.status === 404) return null;
        throw error;
      }),
    save: (article) => request('PUT', path(article.id), article),
    delete: (id) => request('DELETE', path(id)),
  };
}
