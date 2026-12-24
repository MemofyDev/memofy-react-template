import {Spinner} from '@astryxdesign/core/Spinner';
import {lazy, Suspense} from 'react';
import {Route, Routes} from 'react-router';
import {RESOURCES} from '@/domain/resources';
import {DashboardLayout} from '@/presentation/layout/DashboardLayout';
import {ArticleFormPage} from '@/presentation/pages/ArticleFormPage';
import {ArticlesPage} from '@/presentation/pages/ArticlesPage';
import {CategoriesPage} from '@/presentation/pages/CategoriesPage';
import {LoginPage} from '@/presentation/pages/LoginPage';
import {MediaPage} from '@/presentation/pages/MediaPage';
import {MembersPage} from '@/presentation/pages/MembersPage';
import {NotFoundPage} from '@/presentation/pages/NotFoundPage';
import {ResourcePage} from '@/presentation/pages/ResourcePage';
import {SettingsPage} from '@/presentation/pages/SettingsPage';
import {TasksPage} from '@/presentation/pages/TasksPage';

const DashboardPage = lazy(() =>
  import('@/presentation/pages/DashboardPage').then((module) => ({default: module.DashboardPage})),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<DashboardLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<Spinner label="Memuat" />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route path="articles" element={<ArticlesPage />} />
        <Route path="articles/new" element={<ArticleFormPage />} />
        <Route path="articles/:id" element={<ArticleFormPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="media" element={<MediaPage />} />
        <Route path="users" element={<MembersPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="settings" element={<SettingsPage />} />
        {RESOURCES.map((def) => (
          <Route key={def.id} path={def.id} element={<ResourcePage key={def.id} def={def} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
