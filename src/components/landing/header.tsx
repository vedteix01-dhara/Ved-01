'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Products', href: '#' },
  { name: 'Features', href: '#features' },
  { name: 'Industries', href: '#' },
  { name: 'Pricing', href: '#' },
  { name: 'Contact', href: '#' },
];

export function LandingHeader() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-xl font-semibold text-gray-900">SentinelWatch</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost">Login</Button>
            <Button>Get Free Trial</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
