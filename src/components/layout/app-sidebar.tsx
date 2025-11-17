'use client';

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
  Shield,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { ThemeToggle } from '../shared/theme-toggle';

const employeeLinks = [
  { href: '/employee', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/employee/screenshots', icon: GanttChartSquare, label: 'Screenshots' },
  { href: '/employee/activity', icon: Activity, label: 'Activity Graph' },
];

const bossLinks = [
  { href: '/boss', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/boss/timeline', icon: GanttChartSquare, label: 'Activity Timeline' },
  { href: '/boss/team', icon: Users, label: 'Team List' },
];

const adminLinks = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/users', icon: Users, label: 'User Management' },
  { href: '/admin/teams', icon: Building, label: 'Team Management' },
  { href: '/admin/policies', icon: Shield, label: 'Policy Settings' },
  { href: '/admin/logs', icon: FileText, label: 'Logs' },
  { href: '/admin/export', icon: Briefcase, label: 'Export Data' },
];

const superAdminLinks = [
  { href: '/super-admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/super-admin/policies', icon: Globe, label: 'Global Policies' },
  { href: '/super-admin/audits', icon: ShieldCheck, label: 'Audit Logs' },
  { href: '/super-admin/roles', icon: User, label: 'Role Management' },
  { href: '/super-admin/settings', icon: Cog, label: 'Global Settings' },
];

const pathToRoleMap: Record<string, { links: typeof employeeLinks, role: string }> = {
  '/employee': { links: employeeLinks, role: 'Employee' },
  '/boss': { links: bossLinks, role: 'Boss' },
  '/admin': { links: adminLinks, role: 'Admin' },
  '/super-admin': { links: superAdminLinks, role: 'Super Admin' },
};

export function AppSidebar() {
  const pathname = usePathname();
  const basePath = '/' + (pathname.split('/')[1] || '');

  const { links, role } = pathToRoleMap[basePath] || { links: [], role: 'User' };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold text-sidebar-foreground">
              SentinelWatch
            </h2>
            <p className="text-xs text-sidebar-foreground/70">{role}</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  tooltip={link.label}
                >
                  <a>
                    <link.icon />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  );
}
