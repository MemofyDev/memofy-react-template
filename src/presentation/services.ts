import {createContext, useContext} from 'react';
import type {ArticleService} from '@/application/articleService';
import type {CategoryService} from '@/application/categoryService';
import type {DashboardService} from '@/application/dashboardService';
import type {MediaService} from '@/application/mediaService';
import type {MemberService} from '@/application/memberService';
import type {ResourceService} from '@/application/resourceService';
import type {SettingsService} from '@/application/settingsService';
import type {TaskService} from '@/application/taskService';
import type {AuthGateway} from '@/domain/auth';

export interface Services {
  articles: ArticleService;
  categories: CategoryService;
  dashboard: DashboardService;
  media: MediaService;
  members: MemberService;
  resources: Record<string, ResourceService>;
  settings: SettingsService;
  tasks: TaskService;
  auth: AuthGateway;
}

export const ServicesContext = createContext<Services | null>(null);

export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (!services) throw new Error('ServicesContext belum disediakan.');
  return services;
}
