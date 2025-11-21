'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  UserCheck,
  Users,
  ArrowRight
} from 'lucide-react';
import { StatCard } from '@/components/shared/stat-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const employees = [
  { name: 'Alice Johnson', status: 'Active', avatar: '1', role: 'Designer' },
  { name: 'Bob Williams', status: 'Inactive', avatar: '2', role: 'Developer' },
  { name: 'Charlie Brown', status: 'Active', avatar: '3', role: 'Project Manager' },
  { name: 'Diana Miller', status: 'Active', avatar: '4', role: 'QA Tester' },
  { name: 'Ethan Davis', status: 'Inactive', avatar: '5', role: 'Developer' },
];

const alerts = [
  { employee: 'Bob Williams', message: 'Inactive for 12 minutes.', time: '2m ago' },
  { employee: 'Ethan Davis', message: 'Inactive for 8 minutes.', time: '5m ago' },
];

function ClientTimestamp({ timestamp }: { timestamp: string }) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <span>...</span>;
  }

  return <>{new Date(timestamp).toLocaleTimeString()}</>;
}


export default function BossDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Team Members" value="12" icon={Users} />
        <StatCard title="Currently Active" value="9" icon={UserCheck} description="+2 since last hour" />
        <StatCard title="Team Productivity" value="78%" icon={Activity} description="-3% from yesterday" />
        <StatCard title="Open Alerts" value="2" icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Snapshot Gallery</CardTitle>
                    <CardDescription>Latest screenshots from active team members. Click to view details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea>
                        <div className="flex space-x-4 pb-4">
                            {placeholderImages.slice(0, 5).map((img) => (
                                <Link key={img.id} href={`/boss/screenshots/${img.id}`} className="block w-[250px] shrink-0 group">
                                    <div className="overflow-hidden rounded-lg">
                                        <Image
                                            src={img.imageUrl}
                                            alt={img.description}
                                            width={250}
                                            height={150}
                                            className="aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={img.imageHint}
                                        />
                                    </div>
                                    <div className="pt-2 text-sm">
                                        <div className="font-semibold">{img.description}</div>
                                        <div className="text-xs text-muted-foreground">
                                            <ClientTimestamp timestamp={img.timestamp} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                </CardContent>
                <CardFooter className="border-t pt-6">
                    <Button variant="outline" asChild>
                        <Link href="/boss/activity-monitoring">
                            View Detailed Report <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-4">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <div>
                    <p className="font-semibold">{alert.employee}</p>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                  </div>
                  <time className="ml-auto text-xs text-muted-foreground">{alert.time}</time>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employee Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {employees.map((emp) => (
                <div key={emp.name} className="flex items-center">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://picsum.photos/seed/${emp.avatar}/40/40`} />
                    <AvatarFallback>{emp.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{emp.name}</p>
                     <p className="text-xs text-muted-foreground">{emp.role}</p>
                  </div>
                  <div className="ml-auto font-medium">
                    <Badge variant={emp.status === 'Active' ? 'default' : 'outline'} className={emp.status === 'Active' ? 'bg-accent text-accent-foreground' : ''}>
                      {emp.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
