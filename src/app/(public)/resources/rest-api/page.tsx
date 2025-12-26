
'use client';

import * as React from 'react';
import {
  Code,
  Search,
  ChevronDown,
  ChevronRight,
  Shield,
  Users,
  Briefcase,
  ClipboardCheck,
  Clock,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const CodeBlock = ({
  code,
  language,
  className,
}: {
  code: string;
  language: string;
  className?: string;
}) => (
  <div className={cn('rounded-lg bg-gray-900 text-sm', className)}>
    <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
      <span className="text-xs font-semibold text-gray-400">{language}</span>
      <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:bg-gray-700 h-auto p-1">Copy</Button>
    </div>
    <pre className="p-4 overflow-x-auto">
      <code className={`language-${language} text-white`}>{code}</code>
    </pre>
  </div>
);

const apiSections = {
  introduction: {
    title: 'Introduction',
    content: (
      <>
        <h2 className="text-3xl font-bold font-headline mb-4" id="introduction">
          Introduction
        </h2>
        <p className="text-muted-foreground mb-6">
          Welcome to the SentinelWatch REST API documentation. Our API is
          designed to provide programmatic access to your data, allowing you to
          build custom integrations and extend the functionality of our
          platform.
        </p>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Base URL</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              All API requests should be made to the following base URL:
            </p>
            <CodeBlock
              code="https://api.sentinelwatch.com/v1"
              language="bash"
              className="mt-2"
            />
          </CardContent>
        </Card>
      </>
    ),
  },
  authentication: {
    title: 'Authentication',
    content: (
      <>
        <h2 className="text-3xl font-bold font-headline mb-4" id="authentication">
          Authentication
        </h2>
        <p className="text-muted-foreground mb-6">
          All API requests must be authenticated using an API key. You can
          generate an API key from your account settings page. Include your API
          key in the `Authorization` header of your requests.
        </p>
        <Card>
          <CardHeader>
            <CardTitle>Authorization Header</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock
              code={`Authorization: Bearer YOUR_API_KEY`}
              language="http"
            />
          </CardContent>
        </Card>
      </>
    ),
  },
  'users-list': {
    title: 'List Users',
    content: (
      <>
        <h2 className="text-3xl font-bold font-headline mb-4" id="users-list">
          List Users
        </h2>
        <p className="text-muted-foreground mb-6">
          Retrieves a list of all users in your organization.
        </p>
        <div className="flex items-center gap-2 mb-4">
          <Badge>GET</Badge>
          <code className="text-sm font-medium bg-muted px-2 py-1 rounded-md">/users</code>
        </div>

        <h3 className="text-xl font-semibold mb-2">Parameters</h3>
        <p className="text-muted-foreground mb-4">No parameters required.</p>
        
        <h3 className="text-xl font-semibold mb-2">Response</h3>
         <p className="text-muted-foreground mb-4">Returns a JSON array of user objects.</p>
      </>
    ),
  },
};

const navItems = [
  { id: 'introduction', title: 'Introduction', icon: <ChevronRight className="h-4 w-4" /> },
  { id: 'authentication', title: 'Authentication', icon: <Shield className="h-4 w-4" /> },
  {
    id: 'endpoints',
    title: 'Endpoints',
    subItems: [
      { id: 'users', title: 'Users', icon: <Users className="h-4 w-4" />, children: [
        { id: 'users-list', title: 'List Users' },
        { id: 'users-get', title: 'Get User' },
      ]},
      { id: 'projects', title: 'Projects', icon: <Briefcase className="h-4 w-4" />, children: [
        { id: 'projects-list', title: 'List Projects' },
      ]},
      { id: 'tasks', title: 'Tasks', icon: <ClipboardCheck className="h-4 w-4" />, children: [] },
      { id: 'timelogs', title: 'Timelogs', icon: <Clock className="h-4 w-4" />, children: [] },
    ],
  },
];

const SidebarContent = ({
  activeSection,
  setActiveSection,
}: {
  activeSection: string;
  setActiveSection: (id: string) => void;
}) => (
  <nav className="flex flex-col gap-1 p-4">
    {navItems.map((item) => (
      item.subItems ? (
        <Collapsible key={item.id}>
          <CollapsibleTrigger className="w-full">
             <div className="flex items-center justify-between w-full p-2 rounded-md hover:bg-muted font-semibold">
                <span>{item.title}</span>
                <ChevronDown className="h-4 w-4" />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-4">
            {item.subItems.map(sub => (
               <Collapsible key={sub.id}>
                  <CollapsibleTrigger className="w-full">
                     <div className="flex items-center justify-between w-full p-2 rounded-md hover:bg-muted text-sm">
                        <div className="flex items-center gap-2">{sub.icon} {sub.title}</div>
                        <ChevronDown className="h-4 w-4" />
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pl-4">
                      {sub.children.map(child => (
                           <Button
                            key={child.id}
                            variant="ghost"
                            className={cn(
                                "w-full justify-start text-muted-foreground text-xs",
                                activeSection === child.id && "bg-muted text-primary font-semibold"
                            )}
                            onClick={() => setActiveSection(child.id)}
                            >
                            {child.title}
                            </Button>
                      ))}
                  </CollapsibleContent>
                </Collapsible>
            ))}
          </CollapsibleContent>
        </Collapsible>
      ) : (
        <Button
          key={item.id}
          variant="ghost"
          className={cn(
            "w-full justify-start gap-2",
            activeSection === item.id && "bg-muted text-primary font-semibold"
          )}
          onClick={() => setActiveSection(item.id)}
        >
          {item.icon} {item.title}
        </Button>
      )
    ))}
  </nav>
);

export default function RestApiPage() {
  const [activeSection, setActiveSection] = React.useState('introduction');

  const activeContent = apiSections[activeSection as keyof typeof apiSections];

  const requestExample = `
curl -X GET "https://api.sentinelwatch.com/v1/users" \\
     -H "Authorization: Bearer YOUR_API_KEY"
  `.trim();

    const responseExample = `
[
  {
    "id": "usr_123",
    "name": "Alex Ray",
    "email": "alex.ray@example.com",
    "role": "developer"
  },
  {
    "id": "usr_456",
    "name": "Sarah Jones",
    "email": "sarah.jones@example.com",
    "role": "designer"
  }
]
  `.trim();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72">
                <SidebarContent activeSection={activeSection} setActiveSection={setActiveSection} />
              </SheetContent>
            </Sheet>
             <Link href="/" className="flex items-center gap-2">
                <Code className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold font-headline">API Documentation</h1>
            </Link>
          </div>
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search documentation..." className="pl-9" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4">
        <div className="flex">
          <aside className="hidden lg:block w-72 flex-shrink-0 border-r py-8 sticky top-16 h-[calc(100vh-4rem)]">
            <SidebarContent activeSection={activeSection} setActiveSection={setActiveSection} />
          </aside>
          
          <main className="flex-grow py-8 lg:px-8">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {activeContent ? activeContent.content : <p>Select a section to view its documentation.</p>}
            </div>
          </main>

          <aside className="hidden xl:block w-96 flex-shrink-0 py-8 sticky top-16 h-[calc(100vh-4rem)]">
             <div className="space-y-6">
                <h3 className="font-semibold">Request Example</h3>
                <CodeBlock code={requestExample} language="bash" />
                <h3 className="font-semibold">Response Example</h3>
                <CodeBlock code={responseExample} language="json" />
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
