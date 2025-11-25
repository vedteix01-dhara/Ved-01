
'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';


type FeatureCardProps = {
  value: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  href: string;
};

export function FeatureCard({
  value,
  icon,
  title,
  description,
  color,
  href,
}: FeatureCardProps) {
  return (
    <Link href={href} className="block group">
      <Card
        className="h-full flex flex-col transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
      >
        <CardHeader className="flex flex-row items-start gap-4">
          <div
            className={cn(
              'w-14 h-14 rounded-full flex items-center justify-center shrink-0 mt-1',
              color
            )}
          >
            {icon}
          </div>
          <div className="flex-grow">
            <CardTitle className="font-headline text-xl font-semibold">{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
           <CardDescription>{description}</CardDescription>
        </CardContent>
        <CardContent>
            <div className="text-sm font-semibold text-primary group-hover:underline flex items-center">
              Open Page
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
        </CardContent>
      </Card>
    </Link>
  );
}
