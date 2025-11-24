'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  href: string;
};

export function FeatureCard({ icon, title, description, color, href }: FeatureCardProps) {
  return (
    <div className="bg-card p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col">
      <div className={cn("w-14 h-14 rounded-full flex items-center justify-center mb-4", color)}>
        {icon}
      </div>
      <h3 className="font-headline text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground flex-grow">{description}</p>
       <Button asChild variant="link" className="p-0 h-auto justify-start mt-4 text-sm font-semibold text-primary group">
        <Link href={href}>
          Learn More
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
    </div>
  );
}
