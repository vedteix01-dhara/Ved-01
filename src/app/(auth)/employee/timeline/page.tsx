'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import {
  Calendar as CalendarIcon,
  Clock,
  LogIn,
  LogOut,
  Coffee,
  AlertTriangle,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/shared/stat-card';
import { cn } from '@/lib/utils';

const timelineData = [
  { type: 'entry', time: '09:00 AM' },
  { type: 'active', start: '09:00 AM', end: '11:30 AM' },
  { type: 'idle', start: '11:30 AM', end: '11:45 AM' },
  { type: 'active', start: '11:45 AM', end: '01:00 PM' },
  { type: 'break', start: '01:00 PM', end: '01:30 PM' },
  { type: 'active', start: '01:30 PM', end: '03:00 PM' },
  { type: 'idle', start: '03:00 PM', end: '03:10 PM' },
  { type: 'active', start: '03:10 PM', end: '05:30 PM' },
  { type: 'exit', time: '05:30 PM' },
];

const activityLog = [
    { time: '09:00 AM', type: 'Login', event: 'User logged in', status: 'Present' },
    { time: '11:30 AM', type: 'Idle', event: 'Idle for 15 minutes', status: 'Idle' },
    { time: '01:00 PM', type: 'Break', event: 'Lunch break started', status: 'On Break' },
    { time: '01:30 PM', type: 'Active', event: 'Resumed activity', status: 'Active' },
    { time: '03:00 PM', type: 'Idle', event: 'Idle for 10 minutes', status: 'Idle' },
    { time: '05:30 PM', type: 'Logout', event: 'User logged out', status: 'Offline' },
];

const timeToPercent = (time: string) => {
  const [hour, minute] = time.split(/[:\s]/).map(Number);
  const period = time.includes('PM') && hour !== 12 ? 12 : 0;
  const totalMinutes = ((hour % 12) + period) * 60 + minute;
  // Assuming a 9-6 day (9 hours or 540 minutes) starting from 9 AM
  const startOfDayMinutes = 9 * 60;
  return ((totalMinutes - startOfDayMinutes) / (9 * 60)) * 100;
};

export default function EmployeeTimelinePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Visual Timeline</CardTitle>
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-[240px] justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Button>Today</Button>
          </div>
        </CardHeader>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Entry Time" value="09:00 AM" icon={LogIn} />
        <StatCard title="Exit Time" value="05:30 PM" icon={LogOut} />
        <StatCard title="Total Work Hours" value="8h 30m" icon={Clock} />
        <StatCard title="Total Break Time" value="30m" icon={Coffee} />
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Daily Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="w-full h-16 bg-gray-200 dark:bg-gray-800 rounded-lg relative flex items-center">
                 <div className="absolute left-0 right-0 h-8 bg-muted rounded-lg"></div>
                {timelineData.map((event, index) => {
                    if (event.type === 'active') {
                        const left = timeToPercent(event.start);
                        const width = timeToPercent(event.end) - left;
                        return <div key={index} className="absolute h-8 bg-accent rounded-sm" style={{ left: `${left}%`, width: `${width}%` }} title={`Active: ${event.start} - ${event.end}`}></div>
                    }
                     if (event.type === 'idle') {
                        const left = timeToPercent(event.start);
                        const width = timeToPercent(event.end) - left;
                        return <div key={index} className="absolute h-8 bg-yellow-400 rounded-sm" style={{ left: `${left}%`, width: `${width}%` }} title={`Idle: ${event.start} - ${event.end}`}></div>
                    }
                     if (event.type === 'break') {
                        const left = timeToPercent(event.start);
                        const width = timeToPercent(event.end) - left;
                        return <div key={index} className="absolute h-8 bg-orange-400 rounded-sm" style={{ left: `${left}%`, width: `${width}%` }} title={`Break: ${event.start} - ${event.end}`}></div>
                    }
                    if (event.type === 'entry') {
                         return <LogIn key={index} className="absolute h-6 w-6 text-green-600 bg-white rounded-full p-1" style={{ left: `${timeToPercent(event.time)}%`, transform: 'translateX(-50%)' }} title={`Logged In: ${event.time}`} />
                    }
                     if (event.type === 'exit') {
                         return <LogOut key={index} className="absolute h-6 w-6 text-red-600 bg-white rounded-full p-1" style={{ left: `${timeToPercent(event.time)}%`, transform: 'translateX(-50%)' }} title={`Logged Out: ${event.time}`} />
                    }
                    return null;
                })}
            </div>
             <div className="flex justify-between text-xs text-muted-foreground mt-2 px-1">
                <span>9 AM</span>
                <span>10 AM</span>
                <span>11 AM</span>
                <span>12 PM</span>
                <span>1 PM</span>
                <span>2 PM</span>
                <span>3 PM</span>
                <span>4 PM</span>
                <span>5 PM</span>
                <span>6 PM</span>
            </div>
             <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <div className="flex items-center gap-2"><div className="h-4 w-4 rounded bg-accent"></div><span>Active Time</span></div>
                <div className="flex items-center gap-2"><div className="h-4 w-4 rounded bg-yellow-400"></div><span>Idle Time</span></div>
                <div className="flex items-center gap-2"><div className="h-4 w-4 rounded bg-orange-400"></div><span>Break Time</span></div>
                <div className="flex items-center gap-2"><div className="h-4 w-4 rounded bg-muted"></div><span>Offline</span></div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Activity Type</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activityLog.map((log, index) => (
                <TableRow key={index}>
                  <TableCell>{log.time}</TableCell>
                  <TableCell>
                     <Badge variant={
                         log.type === 'Login' || log.type === 'Active' ? 'default' :
                         log.type === 'Idle' ? 'secondary' : 'destructive'
                     } className={log.type === 'Login' || log.type === 'Active' ? 'bg-accent text-accent-foreground' : ''}>{log.type}</Badge>
                  </TableCell>
                  <TableCell>{log.event}</TableCell>
                  <TableCell>
                    <Badge variant={log.status === 'Present' || log.status === 'Active' ? 'outline' : 'secondary'}>
                        {log.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </div>
  );
}
