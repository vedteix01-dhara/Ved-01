
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, ChevronUp, Lightbulb, MessageSquare, Plus, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import Link from 'next/link';

const featureRequests = [
    {
        id: 1,
        title: "Dark Mode for Desktop App",
        description: "Implement a full dark mode theme for the desktop application to reduce eye strain during night-time work.",
        votes: 128,
        comments: 14,
        category: "Desktop App",
        status: "Planned"
    },
    {
        id: 2,
        title: "Integration with Slack",
        description: "Allow notifications for starting/stopping tasks and receiving productivity reports directly in a Slack channel.",
        votes: 95,
        comments: 22,
        category: "Integrations",
        status: "Under Consideration"
    },
    {
        id: 3,
        title: "Mobile App for iOS and Android",
        description: "Develop a native mobile application to track time, manage tasks, and view reports on the go.",
        votes: 210,
        comments: 45,
        category: "Mobile App",
        status: "In Progress"
    },
    {
        id: 4,
        title: "Geofencing for Automatic Time Tracking",
        description: "Automatically start and stop the timer when an employee enters or leaves a designated work location.",
        votes: 150,
        comments: 18,
        category: "Time Tracking",
        status: "Planned"
    },
    {
        id: 5,
        title: "Customizable Report Templates",
        description: "Allow users to create and save their own report templates for recurring reporting needs.",
        votes: 88,
        comments: 9,
        category: "Reports",
        status: "Released"
    },
     {
        id: 6,
        title: "Task Dependencies",
        description: "Ability to set dependencies between tasks, so one task cannot be started until another is completed.",
        votes: 112,
        comments: 25,
        category: "Task Management",
        status: "In Progress"
    },
];

const statusColors: { [key: string]: string } = {
    "Under Consideration": "bg-yellow-100 text-yellow-800",
    "Planned": "bg-blue-100 text-blue-800",
    "In Progress": "bg-purple-100 text-purple-800",
    "Released": "bg-green-100 text-green-800",
};

export default function FeatureRequestsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredRequests = featureRequests.filter(req => {
      const matchesSearch = req.title.toLowerCase().includes(searchTerm.toLowerCase()) || req.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'all' || req.status.toLowerCase().replace(' ', '-') === activeTab;
      return matchesSearch && matchesTab;
  });

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold font-headline mb-4">
            Feature Requests
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have an idea for a new feature? Share it with us! Browse ideas from other users and vote for your favorites.
          </p>
           <div className="mt-8">
             <Button size="lg">
                <Plus className="mr-2 h-5 w-5" />
                Request a Feature
            </Button>
           </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                 <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Search for a feature..."
                      className="pl-10 h-11"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                 <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid grid-cols-2 sm:grid-cols-5 w-full md:w-auto">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="under-consideration">Considering</TabsTrigger>
                        <TabsTrigger value="planned">Planned</TabsTrigger>
                        <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                        <TabsTrigger value="released">Released</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
            
            <div className="space-y-4">
                {filteredRequests.map(req => (
                    <Card key={req.id} className="flex flex-col sm:flex-row items-start gap-4 p-4 transition-colors hover:bg-muted/50">
                        <div className="flex-shrink-0 flex sm:flex-col items-center gap-2 text-center border rounded-lg p-2">
                           <Button variant="ghost" size="icon" className="h-8 w-8">
                             <ChevronUp className="h-6 w-6" />
                           </Button>
                           <span className="font-bold text-lg">{req.votes}</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold">{req.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{req.description}</p>
                             <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                                <Badge variant="outline">{req.category}</Badge>
                                <div className="flex items-center gap-1.5">
                                    <MessageSquare className="h-4 w-4" />
                                    <span>{req.comments} comments</span>
                                </div>
                            </div>
                        </div>
                         <div className="w-full sm:w-auto">
                           <Badge className={`w-full justify-center sm:w-auto ${statusColors[req.status]}`}>{req.status}</Badge>
                        </div>
                    </Card>
                ))}
            </div>

             {filteredRequests.length === 0 && (
                <div className="text-center py-20">
                    <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">No features found</h3>
                    <p className="mt-2 text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
            )}

            <div className="mt-12">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#" isActive>2</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                         <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              See How Our Latest Features Work
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and explore all the powerful tools SentinelWatch has to offer.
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
