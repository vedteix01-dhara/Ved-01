
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CheckCircle, Clock, Users, Shield } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  companyName: z.string().min(1, 'Company name is required'),
  teamSize: z.string().min(1, 'Please select a team size'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const demoBenefits = [
    { icon: Clock, text: "Discover how to reclaim hours with automated time tracking." },
    { icon: Users, text: "Learn to manage team productivity with real-time monitoring." },
    { icon: Shield, text: "See how our secure payroll and attendance features work." },
]

export default function BookADemoPage() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      teamSize: '',
      message: '',
    },
  });

  function onSubmit(data: FormData) {
    console.log(data);
    toast({
      title: 'Demo Request Sent!',
      description:
        'Thank you for your interest. We will be in touch shortly to schedule your demo.',
    });
    form.reset();
  }

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-12 md:py-20">
        <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
                 <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 font-headline">Book a Demo</h1>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                        See SentinelWatch in action and learn how our platform can help you optimize your team's productivity.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 md:gap-12 items-start">
                    <div className="space-y-8">
                        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">During the live demo, we will show you how to:</h2>
                        <ul className="space-y-4">
                            {demoBenefits.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <item.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <span className="text-gray-700 dark:text-gray-300 mt-1">{item.text}</span>
                                </li>
                            ))}
                        </ul>
                         <p className="text-sm text-gray-500 dark:text-gray-400">
                            No credit card required. For further questions, please feel free to <Link href="/contact-us" className="text-primary hover:underline">contact us</Link>.
                        </p>
                    </div>

                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>Request Your Demo</CardTitle>
                            <CardDescription>Fill out the form below and we'll get in touch.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>First Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                    <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Last Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Doe" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Work Email</FormLabel>
                                        <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="john.doe@company.com"
                                            {...field}
                                        />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="companyName"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Company Name</FormLabel>
                                        <FormControl>
                                        <Input placeholder="Your Company" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="teamSize"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Team Size</FormLabel>
                                        <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        >
                                        <FormControl>
                                            <SelectTrigger>
                                            <SelectValue placeholder="Select team size" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="1-10">1-10 members</SelectItem>
                                            <SelectItem value="11-50">11-50 members</SelectItem>
                                            <SelectItem value="51-200">51-200 members</SelectItem>
                                            <SelectItem value="201-500">201-500 members</SelectItem>
                                            <SelectItem value="500+">500+ members</SelectItem>
                                        </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Message (Optional)</FormLabel>
                                        <FormControl>
                                        <Textarea
                                            placeholder="Tell us anything else you'd like to know."
                                            {...field}
                                        />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                                <Button type="submit" className="w-full" size="lg">
                                    Submit Request
                                </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
