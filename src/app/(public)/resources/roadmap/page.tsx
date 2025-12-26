
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, CheckCircle, Clock, Lightbulb, List, Rocket } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const roadmapData = {
    q3_2024: {
        inProgress: [
            { title: "Mobile App for iOS and Android", category: "Mobile" },
            { title: "Task Dependencies", category: "Task Management" }
        ],
        planned: [
            { title: "Dark Mode for Desktop App", category: "Desktop App" },
            { title: "Geofencing for Automatic Time Tracking", category: "Time Tracking" }
        ],
        completed: [
            { title: "Customizable Report Templates", category: "Reports" }
        ]
    },
    q4_2024: {
        inProgress: [],
        planned: [
            { title: "Integration with Slack", category: "Integrations" },
            { title: "Advanced User Roles & Permissions", category: "Admin" }
        ],
        completed: []
    },
    future: {
        inProgress: [],
        planned: [
            { title: "AI-Powered Productivity Suggestions", category: "AI" },
            { title: "Client Portal for Project Access", category: "Projects" }
        ],
        completed: []
    }
}

const statusConfig = {
    inProgress: { icon: <Clock className="h-4 w-4" />, label: 'In Progress', color: "bg-purple-100 text-purple-800" },
    planned: { icon: <List className="h-4 w-4" />, label: 'Planned', color: "bg-blue-100 text-blue-800" },
    completed: { icon: <CheckCircle className="h-4 w-4" />, label: 'Completed', color: "bg-green-100 text-green-800" }
}

type Status = keyof typeof statusConfig;

const RoadmapColumn = ({ title, items, status }: { title: string, items: {title: string, category: string}[], status: Status }) => (
    <div className="space-y-4">
        <div className="flex items-center gap-2">
            {statusConfig[status].icon}
            <h3 className="text-xl font-bold">{title}</h3>
            <span className="text-sm font-semibold text-muted-foreground">({items.length})</span>
        </div>
        <div className="space-y-4">
            {items.map((item, index) => (
                <Card key={index} className="shadow-sm">
                    <CardContent className="p-4 space-y-2">
                        <p className="font-semibold">{item.title}</p>
                        <Badge variant="outline">{item.category}</Badge>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
)


export default function RoadmapPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-6">
                <Rocket className="h-10 w-10 text-primary" />
            </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Product Roadmap
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Check out what we're working on, what's coming soon, and what we've recently released. Your feedback helps shape our future!
          </p>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="q3_2024">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 max-w-2xl mx-auto h-auto">
              <TabsTrigger value="q3_2024" className="py-2">Q3 2024</TabsTrigger>
              <TabsTrigger value="q4_2024" className="py-2">Q4 2024</TabsTrigger>
              <TabsTrigger value="future" className="py-2">Future</TabsTrigger>
            </TabsList>
            
            <TabsContent value="q3_2024" className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <RoadmapColumn title="In Progress" items={roadmapData.q3_2024.inProgress} status="inProgress" />
                    <RoadmapColumn title="Planned" items={roadmapData.q3_2024.planned} status="planned" />
                    <RoadmapColumn title="Completed" items={roadmapData.q3_2024.completed} status="completed" />
                </div>
            </TabsContent>
            
             <TabsContent value="q4_2024" className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <RoadmapColumn title="In Progress" items={roadmapData.q4_2024.inProgress} status="inProgress" />
                    <RoadmapColumn title="Planned" items={roadmapData.q4_2024.planned} status="planned" />
                    <RoadmapColumn title="Completed" items={roadmapData.q4_2024.completed} status="completed" />
                </div>
            </TabsContent>

            <TabsContent value="future" className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <RoadmapColumn title="In Progress" items={roadmapData.future.inProgress} status="inProgress" />
                    <RoadmapColumn title="Planned" items={roadmapData.future.planned} status="planned" />
                    <RoadmapColumn title="Completed" items={roadmapData.future.completed} status="completed" />
                </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      
       {/* Feature Request CTA */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
           <Card className="max-w-4xl mx-auto border-dashed">
            <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="hidden sm:block bg-primary/10 p-4 rounded-full">
                        <Lightbulb className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Have an idea for a new feature?</h3>
                        <p className="text-muted-foreground">We'd love to hear it. Submit your idea and vote on others.</p>
                    </div>
                </div>
                <Button asChild>
                    <Link href="/resources/feature-requests">
                        Suggest a Feature <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
       </section>

      {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Explore Our Latest Features
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and see how SentinelWatch can transform your team's productivity.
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

