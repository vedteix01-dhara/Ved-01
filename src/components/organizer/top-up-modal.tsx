
'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';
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
import {
  CreditCard,
  Loader2,
  PartyPopper,
  XCircle,
  Banknote,
  Landmark,
  Wallet,
  QrCode,
} from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Label } from '../ui/label';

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
type Step =
  | 'selectPlan'
  | 'paymentForm'
  | 'processing'
  | 'success'
  | 'failure';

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

  const processPayment = (paymentData: any) => {
    setStep('processing');
    setPaymentError(null);

    // Simulate payment processing
    setTimeout(() => {
      // Simulate a random payment failure for demonstration
      const shouldFail =
        (paymentData.cardNumber && paymentData.cardNumber.endsWith('0')) ||
        (paymentData.upiId && paymentData.upiId.includes('fail'));

      if (shouldFail) {
        setPaymentError(
          'Your payment could not be processed. Please check your details and try again.'
        );
        setStep('failure');
      } else {
        activateSubscription(selectedPlan!);
        setStep('success');
      }
    }, 2000);
  };

  const handlePaymentSubmit = (values: PaymentFormValues) => {
    processPayment(values);
  };

  const QrCodeTimer = () => {
    const [timeLeft, setTimeLeft] = React.useState(300); // 5 minutes in seconds

    React.useEffect(() => {
      if (timeLeft === 0) return;

      const timerId = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);

      return () => clearInterval(timerId);
    }, [timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
      <div className="text-center text-lg font-medium text-destructive">
        {minutes.toString().padStart(2, '0')}:
        {seconds.toString().padStart(2, '0')}
      </div>
    );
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
          <div className="w-full max-w-lg">
            <DialogHeader className="p-6 text-center">
              <DialogTitle className="text-2xl font-bold">
                Complete Your Payment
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
              <Tabs defaultValue="card" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="card">
                    <CreditCard className="h-5 w-5" />
                  </TabsTrigger>
                  <TabsTrigger value="upi">
                    <Banknote className="h-5 w-5" />
                  </TabsTrigger>
                  <TabsTrigger value="netbanking">
                    <Landmark className="h-5 w-5" />
                  </TabsTrigger>
                  <TabsTrigger value="wallet">
                    <Wallet className="h-5 w-5" />
                  </TabsTrigger>
                  <TabsTrigger value="qr">
                    <QrCode className="h-5 w-5" />
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="card" className="pt-4">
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
                      <div className="flex justify-end pt-4">
                        <Button type="submit">Pay {selectedPlan?.price}</Button>
                      </div>
                    </form>
                  </Form>
                </TabsContent>
                <TabsContent value="upi" className="pt-4 space-y-4">
                  <div className="flex justify-around">
                    <Button variant="outline" size="lg">Google Pay</Button>
                    <Button variant="outline" size="lg">PhonePe</Button>
                    <Button variant="outline" size="lg">Paytm</Button>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="upi-id">Enter UPI ID</Label>
                    <Input id="upi-id" placeholder="yourname@bank" />
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => processPayment({ upiId: 'test@upi' })}
                  >
                    Pay via UPI
                  </Button>
                </TabsContent>
                <TabsContent value="netbanking" className="pt-4 space-y-4">
                   <div className="space-y-2">
                    <Label>Select Bank</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your bank" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sbi">State Bank of India</SelectItem>
                        <SelectItem value="hdfc">HDFC Bank</SelectItem>
                        <SelectItem value="icici">ICICI Bank</SelectItem>
                        <SelectItem value="axis">Axis Bank</SelectItem>
                        <SelectItem value="kotak">Kotak Mahindra Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full" onClick={() => processPayment({})}>Proceed to Net Banking</Button>
                </TabsContent>
                <TabsContent value="wallet" className="pt-4 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <Button variant="outline" size="lg" className="h-16">Paytm Wallet</Button>
                        <Button variant="outline" size="lg" className="h-16">Amazon Pay</Button>
                        <Button variant="outline" size="lg" className="h-16">Mobikwik</Button>
                    </div>
                    <Button className="w-full" onClick={() => processPayment({})}>Pay with Wallet</Button>
                </TabsContent>
                <TabsContent value="qr" className="pt-4 space-y-4 flex flex-col items-center">
                    <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=sentinel@watch&pn=SentinelWatch&am=${selectedPlan?.price?.replace('₹','')}&cu=INR`} alt="QR Code" width={200} height={200} />
                    <p className="text-sm text-muted-foreground">Scan QR code with any UPI app</p>
                    <QrCodeTimer />
                    <Button className="w-full" onClick={() => processPayment({})}>Mark as Paid</Button>
                </TabsContent>
              </Tabs>
              <Button
                type="button"
                variant="link"
                className="mt-4"
                onClick={() => setStep('selectPlan')}
              >
                Back to plan selection
              </Button>
            </div>
          </div>
        );
      case 'processing':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h2 className="text-2xl font-semibold">Processing Payment</h2>
            <p className="text-muted-foreground">
              Please wait, do not refresh the page.
            </p>
          </div>
        );
      case 'success':
        return (
          <div className="flex flex-col items-center justify-center gap-4 text-center p-6">
            <PartyPopper className="h-12 w-12 text-green-500" />
            <h2 className="text-2xl font-semibold">Payment Successful!</h2>
            <p className="text-muted-foreground">
              Your subscription is now active. You now have full access to the
              platform.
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
                {paymentError || 'An unexpected error occurred.'}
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
