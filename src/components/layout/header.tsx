
'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Bell, Menu, Search, Shield } from 'lucide-react';

import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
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
import { Separator } from '../ui/separator';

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
  '/about-us': 'About Us',
  '/affiliate-program': 'Affiliate Program',
  '/book-a-demo': 'Book a Demo',
  '/case-studies': 'Case Studies',
  '/contact-us': 'Contact Us',
  '/download': 'Download',
  '/perks': 'Perks',
  '/pricing': 'Pricing',
  '/use-cases': 'Use Cases',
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
  { name: 'About', href: '/about-us' },
  { name: 'Features', href: '/#features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Use Cases', href: '/use-cases' },
  { name: 'Contact', href: '/contact-us' },
];

const AuthHeaderContent = () => {
    const pathname = usePathname();
    const title = getTitleForPath(pathname);
    return (
        <div className="flex h-16 items-center gap-4 px-4 md:px-6">
            <div className="flex items-center gap-4">
                 <div className="md:hidden">
                    <SidebarTrigger />
                 </div>
                <h1 className="font-headline text-xl font-semibold md:text-2xl">
                {title}
                </h1>
            </div>

             <div className="flex-1 px-4">
                <form className="relative mx-auto max-w-xl">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                    type="search"
                    placeholder="Search..."
                    className="w-full pl-8"
                    />
                </form>
            </div>

            <div className="flex items-center gap-2">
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
        </div>
    )
}

const PublicHeaderContent = () => {
     return (
        <>
            <div className="flex h-16 items-center gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Shield className="h-5 w-5" />
                        </div>
                        <span className="font-headline text-xl font-semibold">
                        SentinelWatch
                        </span>
                    </Link>
                </div>
                <div className="flex-1 px-4">
                    <form className="relative mx-auto max-w-xl">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                        type="search"
                        placeholder="Search..."
                        className="w-full pl-8"
                        />
                    </form>
                </div>
                <div className="flex items-center gap-2">
                    <div className="hidden md:flex items-center gap-2">
                        <Link href="/login">
                        <Button variant="ghost">Login</Button>
                        </Link>
                        <Link href="/signup">
                        <Button>Sign Up</Button>
                        </Link>
                    </div>
                     <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">Open menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left">
                                <div className="p-4">
                                    <Link href="/" className="flex items-center gap-2 mb-6">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                            <Shield className="h-5 w-5" />
                                        </div>
                                        <span className="font-headline text-xl font-semibold">
                                            SentinelWatch
                                        </span>
                                    </Link>
                                    <nav className="flex flex-col gap-4">
                                        {navLinks.map((link) => (
                                            <Link key={link.name} href={link.href} className="text-lg font-medium text-muted-foreground hover:text-foreground">
                                                {link.name}
                                            </Link>
                                        ))}
                                        <Separator className="my-2"/>
                                        <Link href="/login">
                                            <Button variant="ghost" className="w-full justify-start">Login</Button>
                                        </Link>
                                        <Link href="/signup">
                                            <Button className="w-full justify-start">Sign Up</Button>
                                        </Link>
                                    </nav>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
             <Separator />
            <div className="hidden h-12 items-center justify-center md:flex">
                <NavigationMenu>
                <NavigationMenuList>
                    {navLinks.map((link) => (
                    <NavigationMenuItem key={link.name}>
                        <NavigationMenuLink asChild>
                        <Link
                            href={link.href}
                            className={navigationMenuTriggerStyle()}
                        >
                            {link.name}
                        </Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
                </NavigationMenu>
            </div>
        </>
     )
}

function HeaderContent() {
  const pathname = usePathname();
  const isPublicRoute = ![
    '/home',
    '/employee',
    '/boss',
    '/admin',
    '/super-admin',
    '/organizer'
  ].some(route => pathname.startsWith(route));

  if (isPublicRoute) {
    return <PublicHeaderContent />;
  }
  return <AuthHeaderContent />;
}

export function Header() {
    const pathname = usePathname();
    const isPublicRoute = ![
        '/home',
        '/employee',
        '/boss',
        '/admin',
        '/super-admin',
        '/organizer'
    ].some(route => pathname.startsWith(route));

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex flex-col border-b bg-background/95 backdrop-blur-sm',
        isPublicRoute ? 'container mx-auto' : ''
      )}
    >
        <HeaderContent />
    </header>
  );
}
