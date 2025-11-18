import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, MapPin, Target, Wallet, ShoppingCart, UserCheck, BarChart2 } from 'lucide-react';
import { FeatureCard } from '@/components/landing/feature-card';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';

const features = [
  {
    icon: <MapPin className="h-8 w-8" />,
    title: 'Location Tracking',
    description: 'Real-time tracking to ensure your team is always where they need to be.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: <UserCheck className="h-8 w-8" />,
    title: 'Attendance',
    description: 'Simplify attendance management with easy check-in and check-out features.',
    color: 'bg-sky-100 text-sky-700',
  },
  {
    icon: <BarChart2 className="h-8 w-8" />,
    title: 'Client Visits',
    description: 'Log and manage client visits to maintain strong business relationships.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: 'Targets',
    description: 'Set, track, and manage sales or performance targets for your team.',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    icon: <Wallet className="h-8 w-8" />,
    title: 'Expense Management',
    description: 'Streamline expense reporting and approvals with our intuitive system.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: <ShoppingCart className="h-8 w-8" />,
    title: 'Order Booking',
    description: 'Enable your field team to book orders on the go, directly from the app.',
    color: 'bg-indigo-100 text-indigo-700',
  },
];


export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-36 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full opacity-50 -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-green-50 rounded-full opacity-50 translate-x-20 translate-y-20"></div>
          <div className="container relative px-4 mx-auto">
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Automate Your Field Workflow
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600">
              Our platform provides the tools you need to track, manage, and optimize your team&apos;s performance in the field.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" className="font-semibold">
                Get Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="font-semibold">
                Login
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="py-20 md:py-28 bg-gray-50/70">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900">
                With features such as these, our platform automates your workflow.
              </h2>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
