
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, CheckCircle, Mail, Rss } from 'lucide-react';
import Link from 'next/link';

const systemComponents = [
  {
    name: 'Website & API',
    status: 'Operational',
    uptime: [
      { day: 0, status: 'ok' }, { day: 1, status: 'ok' }, { day: 2, status: 'ok' }, { day: 3, status: 'ok' },
      { day: 4, status: 'ok' }, { day: 5, status: 'ok' }, { day: 6, status: 'ok' }, { day: 7, status: 'ok' },
      { day: 8, status: 'ok' }, { day: 9, status: 'ok' }, { day: 10, status: 'ok' }, { day: 11, status: 'ok' },
      { day: 12, status: 'ok' }, { day: 13, status: 'degraded' }, { day: 14, status: 'ok' }, { day: 15, status: 'ok' },
      // ... up to 90 days
    ].concat(Array(75).fill({ status: 'ok' }))
  },
  {
    name: 'Desktop Trackers (Windows, Mac, Linux)',
    status: 'Operational',
    uptime: Array(90).fill({ status: 'ok' })
  },
  {
    name: 'Web Tracker',
    status: 'Operational',
    uptime: Array(90).fill({ status: 'ok' })
  },
  {
    name: 'Mobile Apps (iOS, Android)',
    status: 'Operational',
    uptime: Array(90).fill({ status: 'ok' })
  },
  {
    name: 'AI Services',
    status: 'Operational',
    uptime: Array(90).fill({ status: 'ok' })
  },
];

const incidentHistory = [
  {
    date: 'August 1, 2024',
    incidents: [
      {
        time: '14:30 UTC',
        title: 'API Degraded Performance',
        status: 'Resolved',
        updates: [
          'A fix has been implemented and we are monitoring the results.',
          'We have identified the issue and are working on a resolution.',
          'We are investigating reports of slow API response times.'
        ]
      }
    ]
  },
  {
    date: 'July 31, 2024',
    incidents: []
  },
  {
    date: 'July 30, 2024',
    incidents: []
  }
]

const UptimeBar = ({ status }: { status: string }) => {
    const colorClass = {
        'ok': 'bg-green-500',
        'degraded': 'bg-yellow-500',
        'outage': 'bg-red-500',
        'nodata': 'bg-gray-300'
    }[status];
    return <div className={`h-8 w-1 ${colorClass}`} title={`Status: ${status}`}></div>
}


export default function StatusPage() {
  return (
    <div className="w-full bg-muted/30">
      {/* Header section */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-headline">System Status</h1>
            </Link>
            <Button asChild variant="outline">
                <Link href="/">Back to Main Site <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12">
        <Card className="mb-8 bg-green-50 border-green-200 shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
                <h2 className="text-2xl font-semibold text-green-900">All Systems Operational</h2>
            </CardContent>
        </Card>

        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Uptime</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {systemComponents.map(component => (
                    <div key={component.name} className="flex flex-col sm:flex-row justify-between sm:items-center">
                        <p className="font-semibold">{component.name}</p>
                        <div className="flex items-center gap-4 mt-2 sm:mt-0">
                           <div className="flex items-center gap-0.5">
                                {component.uptime.map((day, index) => (
                                    <UptimeBar key={index} status={day.status} />
                                ))}
                           </div>
                           <span className="text-sm font-medium text-green-600">{component.status}</span>
                        </div>
                    </div>
                ))}
            </CardContent>
             <CardFooter className="justify-between text-xs text-muted-foreground">
                <span>90 days ago</span>
                <span>Today</span>
            </CardFooter>
        </Card>

        <div>
            <h2 className="text-2xl font-bold font-headline mb-6">Past Incidents</h2>
            <div className="space-y-8">
                {incidentHistory.map(day => (
                    <div key={day.date}>
                        <h3 className="text-lg font-semibold mb-2">{day.date}</h3>
                        <Card>
                            <CardContent className="p-4">
                                {day.incidents.length === 0 ? (
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                        <p className="text-muted-foreground">No incidents reported.</p>
                                    </div>
                                ) : (
                                    day.incidents.map((incident, i) => (
                                        <div key={i}>
                                            <p className="font-semibold">{incident.title}</p>
                                            {incident.updates.map((update, u_i) => (
                                                <div key={u_i} className="pl-6 mt-2 relative">
                                                     <div className="absolute left-0 top-1 h-full border-l-2 border-dashed ml-2"></div>
                                                     <div className="absolute left-0 top-2 h-2 w-2 bg-muted-foreground rounded-full ml-1"></div>
                                                    <p className="text-sm text-muted-foreground">{update}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
             <div className="mt-8 text-center">
                <Link href="#" className="text-primary hover:underline">← Incident History</Link>
             </div>
        </div>
        
        <Separator className="my-12"/>

         <Card className="max-w-3xl mx-auto">
            <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="font-semibold text-lg">Subscribe to Updates</p>
                <div className="flex items-center gap-2">
                    <Button variant="outline"><Mail className="mr-2 h-4 w-4" /> Via Email</Button>
                    <Button variant="outline"><Rss className="mr-2 h-4 w-4" /> Atom Feed</Button>
                    <Button variant="outline"><Rss className="mr-2 h-4 w-4" /> RSS Feed</Button>
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
