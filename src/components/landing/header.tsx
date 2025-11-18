'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#' },
  { name: 'Contact', href: '#' },
];

export function LandingHeader() {
  const pathname = usePathname();
  const isAuthPage = ['/login', '/signup', '/employee', '/boss', '/admin', '/super-admin'].some(p => pathname.startsWith(p))

  if (isAuthPage) return null;

  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-5 w-5" />
            </div>
            <span className="font-headline text-xl font-semibold text-gray-900">SentinelWatch</span>
          </Link>
          
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-gray-600 transition-colors hover:text-primary">
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link href="/login">
                <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
                <Button>Get Free Trial</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
