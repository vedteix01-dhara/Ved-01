'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type Plan = {
  price: string;
  duration: string;
  buttonText: string;
  isFeatured?: boolean;
};

export function PlanCard({ price, duration, buttonText, isFeatured }: Plan) {
  const { toast } = useToast();

  const handleBuyClick = () => {
    toast({
      title: 'Plan Selected',
      description: `You have selected the ${duration} plan.`,
    });
  };

  return (
    <Card
      className={cn(
        'flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        isFeatured
          ? 'border-primary border-2 shadow-lg'
          : 'border-border'
      )}
    >
      {isFeatured && (
        <div className="bg-primary text-primary-foreground text-xs font-bold text-center py-1 rounded-t-lg">
          Most Popular
        </div>
      )}
      <CardHeader className="text-center">
        <CardTitle className="text-4xl font-extrabold">{price}</CardTitle>
        <CardDescription className="text-lg font-medium">
          {duration}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm">
        <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>Full feature access</span>
        </div>
         <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>24/7 Support</span>
        </div>
         <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            <span>Unlimited Monitoring</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={isFeatured ? 'default' : 'outline'}
          onClick={handleBuyClick}
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
