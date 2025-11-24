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
  isForced?: boolean;
};

export function TopUpModal({ isOpen, onOpenChange, isForced = false }: TopUpModalProps) {

  const handleOpenChange = (open: boolean) => {
    if (isForced) {
      // Prevent closing if it's a forced modal
      return;
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent 
        className="max-w-4xl p-0 data-[state=open]:h-screen data-[state=open]:max-w-full"
        hideCloseButton={isForced}
        onInteractOutside={isForced ? (e) => e.preventDefault() : undefined}
        onEscapeKeyDown={isForced ? (e) => e.preventDefault() : undefined}
      >
        <div className="flex flex-col items-center justify-center h-full">
            <DialogHeader className="p-6 pb-4 text-center">
            <DialogTitle className="text-3xl font-bold">
                Choose Your Plan
            </DialogTitle>
            <DialogDescription className="text-md text-muted-foreground">
                Upgrade to continue using all features
            </DialogDescription>
            </DialogHeader>
            <div className="p-6 w-full max-w-4xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {plans.map((plan, index) => (
                <PlanCard key={index} {...plan} />
                ))}
            </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
