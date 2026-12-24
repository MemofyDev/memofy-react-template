import {AppShell} from '@astryxdesign/core/AppShell';
import {Icon} from '@astryxdesign/core/Icon';
import {NavIcon} from '@astryxdesign/core/NavIcon';
import {SideNav, SideNavHeading, SideNavItem, SideNavSection} from '@astryxdesign/core/SideNav';
import {LogOut, Moon, Newspaper, Sun} from 'lucide-react';
import {useCallback} from 'react';
import {Navigate, Outlet, useLocation} from 'react-router';
import {ErrorBoundary} from '@/presentation/components/ErrorBoundary';
import {useAsync} from '@/presentation/hooks/useAsync';
import {NAVIGATION} from '@/presentation/layout/navigation';
import {useServices} from '@/presentation/services';
import {useSession} from '@/presentation/session';

export function DashboardLayout() {
  const {pathname} = useLocation();
  const {auth, settings} = useServices();
  const {data: site, reload} = useAsync(useCallback(() => settings.get(), [settings]));
  const {user, setUser, isDark, toggleMode} = useSession();

  if (!user) return <Navigate to="/login" replace />;

  const signOut = () => {
    auth.signOut();
    setUser(null);
  };

  return (
    <AppShell
      sideNav={
        <SideNav
          collapsible
          header={<SideNavHeading heading={site?.siteName ?? 'CMS'} subheading={user.email} icon={<NavIcon icon={<Icon icon={Newspaper} size="sm" />} />} headingHref="/" />}
          footer={
            <SideNavSection title="Akun" isHeaderHidden>
              <SideNavItem label={isDark ? 'Mode terang' : 'Mode gelap'} icon={isDark ? Sun : Moon} onClick={toggleMode} />
              <SideNavItem label="Keluar" icon={LogOut} onClick={signOut} />
            </SideNavSection>
          }>
          {NAVIGATION.map((group) => (
            <SideNavSection key={group.title} title={group.title}>
              {group.items.map((item) => (
                <SideNavItem
                  key={item.href}
                  {...item}
                  isSelected={pathname === item.href || pathname.startsWith(`${item.href}/`)}
                />
              ))}
            </SideNavSection>
          ))}
        </SideNav>
      }>
      {/* key: pindah halaman mereset keadaan error, sidebar tetap bisa dipakai. */}
      <ErrorBoundary key={pathname}>
        <Outlet context={reload} />
      </ErrorBoundary>
    </AppShell>
  );
}
