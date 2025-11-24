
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
  { href: '/admin', icon: Shield, label: 'Admin Section' },
];

const employeeLinks = [
  { href: '/employee', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/employee/screenshots', icon: Video, label: 'Screenshots' },
  { href: '/employee/timeline', icon: GanttChartSquare, label: 'Visual Timeline' },
  { href: '/employee/my-team', icon: Users, label: 'My Team' },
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

const profileLinks = [
    { href: '/employee/profile', icon: User, label: 'Profile' },
    { href: '/employee/settings', icon: Cog, label: 'Settings' },
]

function getRoleConfig(pathname: string) {
    if (pathname.startsWith('/organizer')) return { links: organizerLinks, role: 'Organizer' };
    if (pathname.startsWith('/admin')) return { links: adminLinks, role: 'Admin' };
    if (pathname.startsWith('/boss')) return { links: bossLinks, role: 'Boss' };
    if (pathname.startsWith('/employee')) return { links: employeeLinks, role: 'Employee' };
    if (pathname.startsWith('/super-admin')) return { links: superAdminLinks, role: 'Super Admin' };
    if (pathname.startsWith('/home')) {
        // This can be a shared page, so we can decide what to show.
        // For now, let's assume it detects the organizer role for demonstration
        return { links: organizerLinks, role: 'Organizer' };
    }
    
    // Fallback for root or unrecognized paths
    const basePath = '/' + (pathname.split('/')[1] || '');
     switch (basePath) {
        case '/organizer': return { links: organizerLinks, role: 'Organizer' };
        case '/admin': return { links: adminLinks, role: 'Admin' };
        case '/boss': return { links: bossLinks, role: 'Boss' };
        case '/employee': return { links: employeeLinks, role: 'Employee' };
        case '/super-admin': return { links: superAdminLinks, role: 'Super Admin' };
        case '/home': return { links: [], role: 'User' }; // Default role for home
        default: return { links: [], role: 'User' };
    }
}

export function AppSidebar() {
  const pathname = usePathname();
  const { links, role } = getRoleConfig(pathname);

  const isActive = (href: string) => {
    if (href === '/home' || href === '/admin') {
      return pathname === href;
    }
    // Exact match for dashboards, startsWith for sub-pages
    if (href === '/boss' || href === '/employee' || href === '/super-admin' || href.endsWith('dashboard')) {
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
            <SidebarSeparator className="my-2" />
            {profileLinks.map(link => (
                <SidebarMenuItem key={link.href}>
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
