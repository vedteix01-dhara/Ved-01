
'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Bell, Search, Shield } from 'lucide-react';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { NotificationPanel } from './notification-panel';
import { UserNav } from './user-nav';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';

const pathToTitleMap: Record<string, string> = {
  '/': 'SentinelWatch',
  '/home': 'Home',
  '/organizer/dashboard': 'Organization Dashboard',
  '/organizer/teams': 'Teams',
  '/organizer/management': 'Management',
  '/employee': 'Employee Dashboard',
  '/employee/screenshots': 'My Screenshots',
  '/employee/timeline': 'My Visual Timeline',
  '/employee/my-team': 'My Team',
  '/employee/profile': 'My Profile',
  '/employee/settings': 'Settings',
  '/boss': 'Boss Dashboard',
  '/boss/activity-timeline': 'Activity Timeline',
  '/boss/activity-monitoring': 'Activity Monitoring',
  '/boss/live-view': 'Live Screen Preview',
  '/boss/team-list': 'Team List',
  '/boss/employees': 'Employee Profile',
  '/boss/tasks': 'Task Management',
  '/boss/reports': 'Reports & Analytics',
  '/boss/notifications': 'Notifications',
  '/admin': 'Admin Dashboard',
  '/admin/policies': 'Policy Settings',
  '/admin/users': 'User Management',
  '/admin/teams': 'Team Management',
  '/admin/departments': 'Department Management',
  '/super-admin': 'Super Admin Dashboard',
  '/real-time-status': 'Real-time Status Tracking',
  '/automatic-screenshots': 'Automatic Screenshots',
  '/app-usage': 'App & Website Usage',
  '/idle-time-detection': 'Idle Time Detection',
  '/activity-timeline': 'Activity Timeline View',
  '/productivity-trends': 'Productivity Trends',
};

function getTitleForPath(path: string): string {
  if (pathToTitleMap[path]) {
    return pathToTitleMap[path];
  }

  if (path.startsWith('/admin/teams/')) return 'Team Details';
  if (path.startsWith('/admin/')) {
    const section = path.split('/')[2];
    return `Admin | ${section.charAt(0).toUpperCase() + section.slice(1)}`;
  }
  if (path.startsWith('/boss/screenshots/')) return 'Screenshot Details';
  if (path.startsWith('/boss/employees/')) return 'Employee Profile';
  if (path.startsWith('/employee/my-team/')) return 'Task Tracker';
  if (path.startsWith('/organizer')) return 'Organization';

  const basePath = '/' + path.split('/')[1];
  if (pathToTitleMap[basePath]) return pathToTitleMap[basePath];

  return 'Dashboard';
}

const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Features', href: '/#features' },
  { name: 'Real-time Status', href: '/real-time-status' },
  { name: 'Automatic Screenshots', href: '/automatic-screenshots' },
  { name: 'App & Website Usage', href: '/app-usage' },
  { name: 'Idle Time Detection', href: '/idle-time-detection' },
  { name: 'Activity Timeline', href: '/activity-timeline' },
  { name: 'Productivity Trends', href: '/productivity-trends' },
];

export function Header() {
  const pathname = usePathname();
  const title = getTitleForPath(pathname);

  const isPublicRoute = ['/', '/login', '/signup'].includes(pathname) || pathname.startsWith('/#') || pathname.startsWith('/real-time-status') || pathname.startsWith('/automatic-screenshots') || pathname.startsWith('/app-usage') || pathname.startsWith('/idle-time-detection') || pathname.startsWith('/activity-timeline') || pathname.startsWith('/productivity-trends');
  const isAuthenticatedRoute = !isPublicRoute;

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6',
        isPublicRoute && 'container mx-auto'
      )}
    >
      <div className="flex h-full w-full items-center">
        <div className="flex items-center gap-4">
          {isAuthenticatedRoute && (
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
          )}
          {isPublicRoute ? (
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-5 w-5" />
              </div>
              <span className="font-headline text-xl font-semibold">
                SentinelWatch
              </span>
            </Link>
          ) : (
            <h1 className="font-headline text-xl font-semibold md:text-2xl">
              {title}
            </h1>
          )}
        </div>
        <div className="flex flex-1 items-center justify-end gap-4">
          {isPublicRoute ? (
            <>
              <NavigationMenu className="hidden md:flex">
                <NavigationMenuList>
                  {navLinks.map((link) => (
                    <NavigationMenuItem key={link.name}>
                       <NavigationMenuLink asChild>
                          <Link href={link.href} className={navigationMenuTriggerStyle()}>
                              {link.name}
                          </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link href="/signup">
                  <Button>Sign Up</Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <form className="relative ml-auto hidden sm:flex-initial">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
                />
              </form>
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative rounded-full"
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="sr-only">Toggle notifications</span>
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-[400px] sm:w-[540px] p-0">
                  <NotificationPanel />
                </SheetContent>
              </Sheet>
              <UserNav />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
