'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Activity, Clock, ShieldAlert } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const activityData = [
  { time: '9 AM', activity: 85 },
  { time: '10 AM', activity: 92 },
  { time: '11 AM', activity: 78 },
  { time: '12 PM', activity: 45 },
  { time: '1 PM', activity: 60 },
  { time: '2 PM', activity: 88 },
  { time: '3 PM', activity: 95 },
  { time: '4 PM', activity: 72 },
];

const inactivityLogs = [
    { id: 1, startTime: '12:05 PM', endTime: '12:15 PM', duration: '10 min', reason: 'Idle' },
    { id: 2, startTime: '02:30 PM', endTime: '02:35 PM', duration: '5 min', reason: 'Idle' },
    { id: 3, startTime: '04:10 PM', endTime: '04:25 PM', duration: '15 min', reason: 'Locked Screen' },
];

export default function EmployeeDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Productivity Score"
          value="82%"
          icon={Activity}
          description="+5% from last week"
        />
        <StatCard
          title="Active Time"
          value="6h 45m"
          icon={Clock}
          description="Today"
        />
        <StatCard
          title="Inactivity Alerts"
          value="3"
          icon={ShieldAlert}
          description="Today"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today's Activity</CardTitle>
            <CardDescription>
              Your mouse and keyboard activity throughout the day.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[250px] w-full">
              <BarChart data={activityData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="time"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="activity" fill="var(--color-primary)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Inactivity Logs</CardTitle>
            <CardDescription>
              A log of your recent periods of inactivity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Start Time</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inactivityLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{log.startTime}</TableCell>
                    <TableCell>{log.duration}</TableCell>
                    <TableCell>
                      <Badge variant={log.reason === 'Idle' ? 'secondary' : 'destructive'}>{log.reason}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
