'use client';
import { usePathname } from 'next/navigation';
import { Bell, Search, MoreVertical } from 'lucide-react';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const pathToTitleMap: Record<string, string> = {
  '/employee': 'Employee Dashboard',
  '/employee/screenshots': 'My Screenshots',
  '/employee/timeline': 'My Visual Timeline',
  '/employee/my-team': 'My Team',
  '/employee/profile': 'My Profile',
  '/employee/settings': 'Settings',
  '/boss': 'Boss Dashboard',
  '/boss/activity-timeline': 'Activity Timeline',
  '/boss/activity-monitoring': 'Activity Monitoring',
  '/admin': 'Admin Dashboard',
  '/admin/policies': 'Policy Settings',
  '/admin/users': 'User Management',
  '/admin/teams': 'Team Management',
  '/admin/departments': 'Department Management',
  '/super-admin': 'Super Admin Dashboard',
};

function getTitleForPath(path: string): string {
  // First, check for exact matches
  if (pathToTitleMap[path]) {
    return pathToTitleMap[path];
  }
  
  if (path.startsWith('/admin/teams/')) {
    return 'Team Details';
  }

  if (path.startsWith('/admin/')) {
    const section = path.split('/')[2];
    return `Admin | ${section.charAt(0).toUpperCase() + section.slice(1)}`;
  }
  
  if (path.startsWith('/boss/screenshots/')) {
    return 'Screenshot Details';
  }

  if (path.startsWith('/employee/my-team/')) {
    return 'Task Tracker';
  }

  // Then, check for base paths
  const basePath = '/' + path.split('/')[1];
  if (pathToTitleMap[basePath]) {
    return pathToTitleMap[basePath];
  }

  // Fallback title
  return 'Dashboard';
}

export function Header() {
  const pathname = usePathname();
  const title = getTitleForPath(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="font-headline text-xl font-semibold md:text-2xl">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <form className="relative ml-auto flex-1 sm:flex-initial">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search..."
            className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
          />
        </form>
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
        </Button>
        <UserNav />
      </div>
    </header>
  );
}
