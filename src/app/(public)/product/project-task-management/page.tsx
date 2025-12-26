'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, BarChart2, Users, LayoutDashboard, ListTodo, FileText, Banknote } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
    {
        icon: <LayoutDashboard className="h-8 w-8 text-primary" />,
        title: "Project Dashboard",
        description: "Get a high-level overview of all your projects, deadlines, and team progress in one place."
    },
    {
        icon: <ListTodo className="h-8 w-8 text-primary" />,
        title: "Task Management",
        description: "Create, assign, and track tasks with boards, lists, and timelines to keep everything organized."
    },
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Time Tracking",
        description: "Track time spent on each task and project to ensure accurate billing and resource allocation."
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Team Collaboration",
        description: "Use comments, file attachments, and notifications to keep your team in sync."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Reporting",
        description: "Generate detailed reports on project progress, team productivity, and budget tracking."
    },
    {
        icon: <Banknote className="h-8 w-8 text-primary" />,
        title: "Invoicing",
        description: "Create and send invoices based on tracked hours and project expenses."
    }
];

const businessBenefits = [
    "Improve project completion rates and meet deadlines.",
    "Enhance team collaboration and communication.",
    "Get a real-time view of project progress and budgets.",
    "Optimize resource allocation for maximum efficiency.",
    "Make data-driven decisions to improve future projects.",
];

const faqItems = [
    {
        question: "Can I import tasks from other tools?",
        answer: "Yes, you can easily import your projects and tasks from popular tools like Asana, Trello, and Jira using our CSV import feature."
    },
    {
        question: "Is there a limit to the number of projects or tasks I can create?",
        answer: "Our paid plans offer unlimited projects and tasks. The free plan has some limitations. Please check our pricing page for more details."
    },
    {
        question: "How does this integrate with time tracking?",
        answer: "Our project management software is fully integrated with our time tracker. When you track time, you can assign it to a specific project and task, which automatically updates project reports and budgets."
    },
    {
        question: "Can clients get access to view project progress?",
        answer: "Yes, you can invite clients as guests with view-only permissions, allowing them to see project progress without accessing sensitive company data."
    }
];

export default function ProjectTaskManagementPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Project and Task Management Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Plan, track, and manage your projects from start to finish. Keep your team organized, focused, and on schedule.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="/book-a-demo">Book a Demo</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/project-management-hero/800/600"
                alt="Project Management Dashboard"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="project dashboard interface"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is Project Management Software?</h2>
              <p className="text-lg text-muted-foreground">
                  Project management software helps teams organize, track, and execute projects efficiently. It provides a centralized platform for planning tasks, managing resources, collaborating with team members, and monitoring progress. By bringing all project-related information into one place, it ensures that everyone stays aligned and projects are delivered on time and within budget.
              </p>
          </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">A Complete Project Management Suite</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">From planning to invoicing, we've got you covered at every stage of your project.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <Card key={index} className="p-6 border-0 shadow-none bg-transparent">
                 <div className="flex items-center gap-4">
                    <div className="bg-primary/10 rounded-lg p-3">
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                 </div>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/project-benefits/800/600"
                    alt="Team collaborating on a project"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team meeting"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Streamline Your Workflow and Boost Efficiency</h2>
                    <p className="text-lg text-muted-foreground">
                        Our integrated project management tools help your team collaborate better and deliver results faster.
                    </p>
                    <ul className="space-y-4">
                        {businessBenefits.map((benefit, index) => (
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
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
                <AccordionItem value={`item-${i}`} key={i} className="bg-background rounded-lg px-6 mb-4 shadow-sm">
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
              Take Control of Your Projects Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and experience a smarter way to manage your team's work.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
