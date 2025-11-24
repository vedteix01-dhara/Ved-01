'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { PlanCard, type Plan } from '@/components/organizer/plan-card';

const plans: Plan[] = [
  {
    price: '₹299',
    duration: '7 Days Trial',
    buttonText: 'Buy 7-Day Trial',
    isFeatured: false,
  },
  {
    price: '₹999',
    duration: '1 Month',
    buttonText: 'Buy Monthly Plan',
    isFeatured: true,
  },
  {
    price: '₹9999',
    duration: '1 Year Premium Package',
    buttonText: 'Buy Yearly Plan',
    isFeatured: false,
  },
];

type TopUpModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function TopUpModal({ isOpen, onOpenChange }: TopUpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-center text-3xl font-bold">
            Choose Your Plan
          </DialogTitle>
          <DialogDescription className="text-center text-md text-muted-foreground">
            Upgrade to continue using all features
          </DialogDescription>
        </DialogHeader>
        <div className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {plans.map((plan, index) => (
              <PlanCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
