'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  Calendar as CalendarIcon,
  ChevronDown,
  RefreshCw,
  Clock,
  Laptop,
  BarChart2,
} from 'lucide-react';
import { addDays, format } from 'date-fns';
import { DateRange } from 'react-day-picker';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';
import { placeholderImages } from '@/lib/placeholder-images';
import { StatCard } from '@/components/shared/stat-card';

const employees = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Bob Williams' },
  { id: '3', name: 'Charlie Brown' },
];

const appUsageData = [
  { name: 'VS Code', duration: 180, type: 'Productive' },
  { name: 'Figma', duration: 120, type: 'Productive' },
  { name: 'Slack', duration: 60, type: 'Productive' },
  { name: 'YouTube', duration: 30, type: 'Unproductive' },
  { name: 'Twitter', duration: 25, type: 'Unproductive' },
];

const activityLogs = [
    { timestamp: '10:05 AM', type: 'Screenshot', detail: 'Screenshot Captured', status: 'Active' },
    { timestamp: '10:10 AM', type: 'App Usage', detail: 'Opened "Figma"', status: 'Active' },
    { timestamp: '10:45 AM', type: 'Inactivity', detail: 'Idle for 5 minutes', status: 'Idle' },
    { timestamp: '11:00 AM', type: 'App Usage', detail: 'Switched to "Slack"', status: 'Active' },
    { timestamp: '11:30 AM', type: 'Lock', detail: 'Screen Locked', status: 'Offline' },
];

export default function ActivityMonitoringPage() {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0].id);
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2024, 0, 20),
    to: addDays(new Date(2024, 0, 20), 0),
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Employee Activity Monitoring</CardTitle>
          <CardDescription>
            Detailed overview of employee activity, screenshots, and application usage.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Select defaultValue={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select Employee" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((emp) => (
                  <SelectItem key={emp.id} value={emp.id}>
                    {emp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant="outline"
                  className={cn(
                    'w-[300px] justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, 'LLL dd, y')} -{' '}
                        {format(date.to, 'LLL dd, y')}
                      </>
                    ) : (
                      format(date.from, 'LLL dd, y')
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Current Status" value="Active" icon={Laptop} description={<Badge className="bg-accent text-accent-foreground">Online</Badge>} />
        <StatCard title="Active Time Today" value="5h 21m" icon={Clock} />
        <StatCard title="Idle Time Today" value="48m" icon={Clock} />
        <StatCard title="Last Activity" value="2m ago" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Screenshot Gallery</CardTitle>
            <CardDescription>Automatically captured screenshots.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {placeholderImages.slice(0, 6).map((img) => (
                <div key={img.id} className="group relative">
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    width={300}
                    height={170}
                    className="aspect-video w-full rounded-md object-cover"
                  />
                  <div className="absolute bottom-0 w-full rounded-b-md bg-black/50 p-2 text-xs text-white">
                    {new Date(img.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>App & Website Usage</CardTitle>
            <CardDescription>Time spent on different applications and websites.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={appUsageData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" unit="min" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="duration" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Activity Logs</CardTitle>
            <CardDescription>A detailed log of all captured activities.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Activity Type</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {activityLogs.map((log, index) => (
                        <TableRow key={index}>
                            <TableCell>{log.timestamp}</TableCell>
                            <TableCell>{log.type}</TableCell>
                            <TableCell>{log.detail}</TableCell>
                            <TableCell>
                                <Badge variant={
                                    log.status === 'Active' ? 'default' : 
                                    log.status === 'Idle' ? 'secondary' : 'destructive'
                                }
                                className={log.status === 'Active' ? 'bg-accent text-accent-foreground' : ''}>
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
