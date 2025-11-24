
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  Briefcase,
  Building,
  Cog,
  FileText,
  GanttChartSquare,
  Globe,
  LayoutDashboard,
  LogOut,
  ScreenShare,
  Shield,
  ShieldCheck,
  User,
  Users,
  Video,
  ClipboardCheck,
  Bell,
  BarChartHorizontal,
  Home,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { ThemeToggle } from '../shared/theme-toggle';

const sharedLinks = [
    { href: '/home', icon: Home, label: 'Home' },
];

const organizerLinks = [
  { href: '/organizer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/organizer/teams', icon: Users, label: 'Teams' },
  { href: '/organizer/management', icon: Building, label: 'Management' },
];

const employeeLinks = [
  { href: '/employee', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/employee/screenshots', icon: Video, label: 'Screenshots' },
  { href: '/employee/timeline', icon: GanttChartSquare, label: 'Visual Timeline' },
  { href: '/employee/my-team', icon: Users, label: 'My Team' },
  { href: '/employee/profile', icon: User, label: 'Profile' },
  { href: '/employee/settings', icon: Cog, label: 'Settings' },
];

const bossLinks = [
  { href: '/boss', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/boss/activity-timeline', icon: GanttChartSquare, label: 'Activity Timeline' },
  { href: '/boss/activity-monitoring', icon: Activity, label: 'Activity Monitoring' },
  { href: '/boss/live-view', icon: ScreenShare, label: 'Live View' },
  { href: '/boss/team-list', icon: Users, label: 'Team List' },
  { href: '/boss/tasks', icon: ClipboardCheck, label: 'Task Management' },
  { href: '/boss/reports', icon: BarChartHorizontal, label: 'Reports' },
  { href: '/boss/notifications', icon: Bell, label: 'Notifications' },
];

const adminLinks = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/users', icon: Users, label: 'User Management' },
  { href: '/admin/teams', icon: Building, label: 'Team Management' },
  { href: '/admin/policies', icon: Shield, label: 'Policy Settings' },
  { href: '/admin/departments', icon: Briefcase, label: 'Departments' },
];

const superAdminLinks = [
  { href: '/super-admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '#', icon: Globe, label: 'Global Policies' },
  { href: '#', icon: ShieldCheck, label: 'Audit Logs' },
  { href: '#', icon: User, label: 'Role Management' },
  { href: '#', icon: Cog, label: 'Global Settings' },
];

const pathToRoleMap: Record<string, { links: typeof employeeLinks, role: string }> = {
  '/home': { links: [], role: 'User' },
  '/organizer': { links: organizerLinks, role: 'Organizer' },
  '/employee': { links: employeeLinks, role: 'Employee' },
  '/boss': { links: bossLinks, role: 'Boss' },
  '/admin': { links: adminLinks, role: 'Admin' },
  '/super-admin': { links: superAdminLinks, role: 'Super Admin' },
};

function getRoleConfig(pathname: string) {
    if (pathname.startsWith('/home')) return { links: [], role: 'User' };
    if (pathname.startsWith('/organizer')) return pathToRoleMap['/organizer'];
    if (pathname.startsWith('/admin/')) return pathToRoleMap['/admin'];
    if (pathname.startsWith('/boss/')) return pathToRoleMap['/boss'];
    if (pathname.startsWith('/employee/')) return pathToRoleMap['/employee'];
    const basePath = '/' + (pathname.split('/')[1] || '');
    return pathToRoleMap[basePath] || { links: [], role: 'User' };
}

export function AppSidebar() {
  const pathname = usePathname();
  const { links, role } = getRoleConfig(pathname);

  const isActive = (href: string) => {
     if (href === '/home') {
        return pathname.startsWith(href);
    }
    // Exact match for dashboards, startsWith for sub-pages
    if (href === '/boss' || href === '/employee' || href === '/admin' || href === '/super-admin' || href === '/organizer/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href) && href !== '/';
  };
  
  const allLinks = [...sharedLinks, ...links];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shield className="h-5 w-5" />
            </div>
          </Link>
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold text-sidebar-foreground">
              SentinelWatch
            </h2>
            <p className="text-xs text-sidebar-foreground/70">{role} Portal</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {allLinks.map((link) => (
            <React.Fragment key={link.href}>
             {link.href === '/employee' && <SidebarSeparator className="my-2" />}
            <SidebarMenuItem>
              <Link href={link.href}>
                <SidebarMenuButton
                  isActive={isActive(link.href)}
                  tooltip={link.label}
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            </React.Fragment>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <ThemeToggle />
        <SidebarSeparator />
         <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/login">
              <SidebarMenuButton tooltip="Logout">
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
