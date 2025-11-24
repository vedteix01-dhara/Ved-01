
'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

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
    <AccordionItem
      value={value}
      className="bg-card p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col border-none"
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'w-14 h-14 rounded-full flex items-center justify-center shrink-0 mt-1',
            color
          )}
        >
          {icon}
        </div>
        <div className="flex-grow">
          <h3 className="font-headline text-xl font-semibold">{title}</h3>
          <AccordionContent className="pt-2 text-muted-foreground">
            {description}
          </AccordionContent>
        </div>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <Button
          asChild
          variant="link"
          className="p-0 h-auto justify-start text-sm font-semibold text-primary group"
        >
          <Link href={href}>
            Open Page
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <AccordionTrigger className="p-0 text-sm font-semibold text-primary group [&[data-state=open]>svg]:rotate-180">
          <span className="group-data-[state=closed]:inline group-data-[state=open]:hidden">
            Learn More
          </span>
          <span className="group-data-[state=open]:inline group-data-[state=closed]:hidden">
            Show Less
          </span>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 transition-transform duration-200" />
        </AccordionTrigger>
      </div>
    </AccordionItem>
  );
}
