
'use client';

import { StatCard } from '@/components/shared/stat-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Building,
  Users,
  ShieldCheck,
  Activity,
  UserPlus,
  Shield,
  FileText,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

const recentActivity = [
  {
    action: 'New Team Created',
    detail: 'Marketing team was created by Alex Ray.',
    time: '2h ago',
    icon: <Users className="h-4 w-4" />,
  },
  {
    action: 'Policy Updated',
    detail: 'Screenshot retention period set to 90 days.',
    time: '5h ago',
    icon: <Shield className="h-4 w-4" />,
  },
  {
    action: 'User Invited',
    detail: 'jane.doe@example.com was invited to the Engineering team.',
    time: '1d ago',
    icon: <UserPlus className="h-4 w-4" />,
  },
  {
    action: 'Report Generated',
    detail: 'Monthly productivity report was exported.',
    time: '2d ago',
    icon: <FileText className="h-4 w-4" />,
  },
];

const productivityData = [
    { department: 'Design', productivity: 89 },
    { department: 'Engineering', productivity: 92 },
    { department: 'QA', productivity: 85 },
    { department: 'Marketing', productivity: 78 },
    { department: 'Support', productivity: 81 },
];

const chartConfig = {
  productivity: {
    label: 'Productivity',
    color: 'hsl(var(--chart-1))',
  },
};


export default function OrganizerDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Teams"
          value="8"
          icon={Users}
          description="+1 since last week"
        />
        <StatCard
          title="Total Employees"
          value="124"
          icon={Building}
          description="+5 new employees"
        />
        <StatCard
          title="Overall Productivity"
          value="88%"
          icon={Activity}
          description="-2% from last week"
        />
        <StatCard
          title="Policy Compliance"
          value="97.5%"
          icon={ShieldCheck}
          description="All teams compliant"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Team Productivity</CardTitle>
            <CardDescription>
              Average productivity score across departments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart data={productivityData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="department"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar
                  dataKey="productivity"
                  fill="var(--color-primary)"
                  radius={8}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Organization Activity</CardTitle>
            <CardDescription>
              A log of important events across the organization.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                          {activity.icon}
                        </div>
                        <div>
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">
                            {activity.detail}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {activity.time}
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
