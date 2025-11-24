
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { PlanCard, type Plan } from '@/components/organizer/plan-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSubscription } from '@/context/SubscriptionContext';
import { CreditCard, Loader2, PartyPopper, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const plans: Plan[] = [
  {
    id: 'trial',
    price: '₹299',
    duration: '7 Days Trial',
    buttonText: 'Buy 7-Day Trial',
    isFeatured: false,
  },
  {
    id: 'monthly',
    price: '₹999',
    duration: '1 Month',
    buttonText: 'Buy Monthly Plan',
    isFeatured: true,
  },
  {
    id: 'yearly',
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

const paymentSchema = z.object({
  cardNumber: z
    .string()
    .length(16, 'Card number must be 16 digits')
    .regex(/^\d+$/, 'Card number must only contain digits'),
  cardName: z.string().min(1, 'Name on card is required'),
  expiryDate: z
    .string()
    .length(5, 'Expiry date must be in MM/YY format')
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid MM/YY format'),
  cvv: z
    .string()
    .length(3, 'CVV must be 3 digits')
    .regex(/^\d+$/, 'CVV must only contain digits'),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;
type Step = 'selectPlan' | 'paymentForm' | 'processing' | 'success' | 'failure';

export function TopUpModal({
  isOpen,
  onOpenChange,
  isForced = false,
}: TopUpModalProps) {
  const [step, setStep] = React.useState<Step>('selectPlan');
  const [selectedPlan, setSelectedPlan] = React.useState<Plan | null>(null);
  const [paymentError, setPaymentError] = React.useState<string | null>(null);
  const { activateSubscription } = useSubscription();

  const handleOpenChange = (open: boolean) => {
    if (isForced) return;
    onOpenChange(open);
  };

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: '',
    },
  });

  const handlePlanSelect = (plan: Plan) => {
    setSelectedPlan(plan);
    setStep('paymentForm');
    setPaymentError(null);
  };

  const handlePaymentSubmit = (values: PaymentFormValues) => {
    setStep('processing');
    setPaymentError(null);

    // Simulate payment processing
    setTimeout(() => {
      // Simulate a random payment failure
      if (values.cardNumber.endsWith('0')) {
        setPaymentError(
          'Your payment could not be processed. Please check your card details and try again.'
        );
        setStep('failure');
      } else {
        activateSubscription(selectedPlan!);
        setStep('success');
      }
    }, 2000);
  };

  const renderContent = () => {
    switch (step) {
      case 'selectPlan':
        return (
          <>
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
                {plans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    {...plan}
                    onSelect={() => handlePlanSelect(plan)}
                  />
                ))}
              </div>
            </div>
          </>
        );
      case 'paymentForm':
        return (
          <div className="w-full max-w-md">
            <DialogHeader className="p-6 text-center">
              <DialogTitle className="text-2xl font-bold">
                Secure Payment
              </DialogTitle>
              <DialogDescription>
                You are purchasing the{' '}
                <span className="font-semibold text-primary">
                  {selectedPlan?.duration}
                </span>{' '}
                plan for{' '}
                <span className="font-semibold text-primary">
                  {selectedPlan?.price}
                </span>
                .
              </DialogDescription>
            </DialogHeader>
            <div className="px-6 pb-6">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handlePaymentSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="cardNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Card Number</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="0000 0000 0000 0000"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cardName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name on Card</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex gap-4">
                    <FormField
                      control={form.control}
                      name="expiryDate"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Expiry (MM/YY)</FormLabel>
                          <FormControl>
                            <Input placeholder="MM/YY" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cvv"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>CVV</FormLabel>
                          <FormControl>
                            <Input placeholder="123" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setStep('selectPlan')}
                    >
                      Back
                    </Button>
                    <Button type="submit">
                      Pay {selectedPlan?.price}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        );
      case 'processing':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h2 className="text-2xl font-semibold">Processing Payment</h2>
            <p className="text-muted-foreground">Please wait, do not refresh the page.</p>
          </div>
        );
      case 'success':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <PartyPopper className="h-12 w-12 text-green-500" />
            <h2 className="text-2xl font-semibold">Payment Successful!</h2>
            <p className="text-muted-foreground">
              Your subscription is now active. You now have full access to the platform.
            </p>
          </div>
        );
      case 'failure':
        return (
           <div className="flex flex-col items-center justify-center gap-4 text-center p-6 w-full max-w-md">
            <XCircle className="h-12 w-12 text-destructive" />
            <h2 className="text-2xl font-semibold">Payment Failed</h2>
            <Alert variant="destructive">
              <AlertDescription>
                {paymentError || "An unexpected error occurred."}
              </AlertDescription>
            </Alert>
            <Button className="mt-4" onClick={() => setStep('paymentForm')}>
              Try Again
            </Button>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="p-0 data-[state=open]:h-screen data-[state=open]:max-w-full"
        hideCloseButton={isForced}
        onInteractOutside={isForced ? (e) => e.preventDefault() : undefined}
        onEscapeKeyDown={isForced ? (e) => e.preventDefault() : undefined}
      >
        <div className="flex flex-col items-center justify-center h-full">
          {renderContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
}

