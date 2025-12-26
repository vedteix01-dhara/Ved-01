
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, PlusCircle, Calendar, BarChart, Users, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <PlusCircle className="h-8 w-8 text-primary" />,
        title: "Create & Assign Tasks",
        description: "Easily create new tasks, add descriptions, and assign them to team members."
    },
    {
        icon: <Calendar className="h-8 w-8 text-primary" />,
        title: "Set Deadlines & Priorities",
        description: "Organize your workflow by setting due dates and priority levels for every task."
    },
    {
        icon: <BarChart className="h-8 w-8 text-primary" />,
        title: "Track Progress",
        description: "Monitor task status from 'To Do' to 'Done' and keep an eye on project progress."
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Collaborate with Team",
        description: "Add comments, attach files, and keep all task-related communication in one place."
    }
];

const managerBenefits = [
    "Ensure projects stay on schedule and within budget.",
    "Improve team alignment and clarity on responsibilities.",
    "Get a real-time overview of your team's workload.",
    "Reduce the need for status update meetings.",
    "Make data-driven decisions to optimize resource allocation.",
];


const faqItems = [
    {
        question: "Can I create subtasks?",
        answer: "Yes, our task management system supports creating and managing subtasks to break down larger tasks into smaller, more manageable steps."
    },
    {
        question: "Can I attach files to tasks?",
        answer: "Yes, you can attach files, documents, and images to any task to provide all necessary context and resources in one place."
    },
    {
        question: "Does it integrate with other tools?",
        answer: "Our task management system is designed to work seamlessly with our time tracker. We are also working on integrations with other popular project management tools."
    },
    {
        question: "Is there a Kanban board view?",
        answer: "Yes, you can visualize your workflow using a Kanban board view, allowing you to easily drag and drop tasks between different stages (e.g., To Do, In Progress, Done)."
    }
];

export default function TaskManagementPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Task Management System
              </h1>
              <p className="text-lg text-muted-foreground">
                Create, manage, and track tasks with ease. Keep your team aligned and projects on schedule.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Start Free Trial</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="/book-a-demo">Book a Demo</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/task-management-hero/800/600"
                alt="Task Management Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="task board interface"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* What you can do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">What you can do with Task Management</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our task management system is designed to streamline your workflow and enhance team collaboration.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatYouCanDo.map((item, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-none bg-transparent">
                 <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/task-benefits/800/600"
                    alt="Team collaborating on tasks"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team collaboration"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">A Better Way to Manage Your Team's Tasks</h2>
                    <p className="text-lg text-muted-foreground">
                        Boost your team's efficiency and keep everyone in sync with a centralized task management hub.
                    </p>
                    <ul className="space-y-4">
                        {managerBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
       </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
                <AccordionItem value={`item-${i}`} key={i} className="bg-muted/30 rounded-lg px-6 mb-4">
                    <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">
                        {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base pt-2">
                        {item.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Ready to Streamline Your Task Management?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and take control of your team's projects and tasks.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
