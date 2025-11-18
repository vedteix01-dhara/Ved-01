import Link from 'next/link';
import { Shield, Twitter, Facebook, Linkedin } from 'lucide-react';

const footerLinks = {
    Product: [
        { name: 'Features', href: '#' },
        { name: 'Pricing', href: '#' },
        { name: 'Integrations', href: '#' },
        { name: 'Updates', href: '#' },
    ],
    Company: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Contact Us', href: '#' },
    ],
    Services: [
        { name: 'Implementation', href: '#' },
        { name: 'Training', href: '#' },
        { name: 'Support', href: '#' },
    ],
};

const socialLinks = [
    { icon: <Twitter className="h-5 w-5" />, href: '#' },
    { icon: <Facebook className="h-5 w-5" />, href: '#' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#' },
];


export function LandingFooter() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Shield className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-headline text-xl font-semibold">SentinelWatch</span>
            </Link>
            <p className="text-sm text-muted-foreground">Automate your field workflow and boost productivity.</p>
          </div>
          
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-headline font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SentinelWatch. All rights reserved.</p>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
                {socialLinks.map((link, i) => (
                    <Link key={i} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {link.icon}
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
