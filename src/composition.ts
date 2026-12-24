// Merakit adapter ke use case. Dipakai main.tsx dan Storybook.
import {createArticleService} from '@/application/articleService';
import {createCategoryService} from '@/application/categoryService';
import {createDashboardService} from '@/application/dashboardService';
import {createMediaService} from '@/application/mediaService';
import {createMemberService} from '@/application/memberService';
import {createResourceService} from '@/application/resourceService';
import {createSettingsService} from '@/application/settingsService';
import {createTaskService} from '@/application/taskService';
import type {Article, ArticleRepository} from '@/domain/article';
import type {Category} from '@/domain/category';
import type {Media} from '@/domain/media';
import type {Member} from '@/domain/member';
import type {ResourceRecord} from '@/domain/resource';
import {RESOURCES} from '@/domain/resources';
import type {SiteSettings} from '@/domain/settings';
import type {SavedView, Task} from '@/domain/task';
import {createDemoAnalytics} from '@/infrastructure/demoAnalytics';
import {createDemoAuthGateway} from '@/infrastructure/demoAuthGateway';
import {seedArticles, seedCategories, seedMembers, seedResources, seedTasks} from '@/infrastructure/seed';
import {createHttpArticleRepository} from '@/infrastructure/http/httpArticleRepository';
import {createHttpClient} from '@/infrastructure/http/httpClient';
import {createHttpAuthGateway} from '@/infrastructure/http/httpAuthGateway';
import {createStorageCollection} from '@/infrastructure/storageCollection';
import {TOKEN_KEY} from '@/infrastructure/userSession';
import type {Services} from '@/presentation/services';

interface Options {
  /** Jika diisi, login dan artikel memakai REST API ini. */
  apiUrl?: string;
  onUnauthorized?: () => void;
}

export function createServices(storage: Storage, session: Storage, {apiUrl, onUnauthorized}: Options = {}): Services {
  // Dengan API: login dan artikel lewat server. Tanpa API: mode demo.
  const client = {baseUrl: apiUrl ?? '', getToken: () => session.getItem(TOKEN_KEY)};
  const auth = apiUrl ? createHttpAuthGateway(createHttpClient(client), session) : createDemoAuthGateway(session);
  const articles: ArticleRepository = apiUrl
    ? createHttpArticleRepository(
        createHttpClient({
          ...client,
          onUnauthorized: () => {
            auth.signOut();
            onUnauthorized?.();
          },
        }),
      )
    : createStorageCollection<Article>(storage, 'cms.articles', seedArticles);
  const categories = createStorageCollection<Category>(storage, 'cms.categories', seedCategories);

  const media = createStorageCollection<Media>(storage, 'cms.media', []);
  const members = createStorageCollection<Member>(storage, 'cms.members', seedMembers);

  return {
    articles: createArticleService(articles, categories),
    categories: createCategoryService(categories, articles),
    media: createMediaService(media),
    members: createMemberService(members),
    dashboard: createDashboardService({analytics: createDemoAnalytics(), articles, categories, media, members}),
    tasks: createTaskService(
      createStorageCollection<Task>(storage, 'cms.tasks', seedTasks),
      createStorageCollection<SavedView>(storage, 'cms.taskViews', []),
    ),
    settings: createSettingsService(createStorageCollection<SiteSettings & {id: string}>(storage, 'cms.settings', [])),
    resources: Object.fromEntries(
      RESOURCES.map((def) => [
        def.id,
        createResourceService(def, createStorageCollection<ResourceRecord>(storage, `cms.${def.id}`, seedResources[def.id] ?? [])),
      ]),
    ),
    auth,
  };
}
