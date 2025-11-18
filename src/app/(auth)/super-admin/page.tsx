'use client';

import { StatCard } from '@/components/shared/stat-card';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Building, Server, ShieldCheck, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

const chartData = [
  { month: 'January', users: 1860 },
  { month: 'February', users: 3050 },
  { month: 'March', users: 2370 },
  { month: 'April', users: 1973 },
  { month: 'May', users: 2809 },
  { month: 'June', users: 3214 },
];

const chartConfig = {
  users: {
    label: 'Users',
    color: 'hsl(var(--chart-1))',
  },
};

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Companies" value="23" icon={Building} description="+2 this month" />
        <StatCard title="Total Users" value="15,482" icon={Users} description="+1.2k this month" />
        <StatCard title="Global Admins" value="5" icon={ShieldCheck} />
        <StatCard title="System Health" value="Healthy" icon={Server} description={<Badge className="bg-accent text-accent-foreground">99.9% Uptime</Badge>} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>New User Sign-ups</CardTitle>
          <CardDescription>Monthly new user registrations across the platform.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <AreaChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Area dataKey="users" type="natural" fill="var(--color-primary)" fillOpacity={0.4} stroke="var(--color-primary)" />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
