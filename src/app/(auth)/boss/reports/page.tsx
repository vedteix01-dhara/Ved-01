
'use client';

import { useState } from 'react';
import { addDays, format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  Calendar as CalendarIcon,
  Download,
  Users,
  Activity,
  Clock,
  CheckCircle,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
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
import { cn } from '@/lib/utils';
import { StatCard } from '@/components/shared/stat-card';

const productivityData = [
  { name: 'Alice J.', productivity: 92 },
  { name: 'Bob W.', productivity: 85 },
  { name: 'Charlie B.', productivity: 78 },
  { name: 'Diana M.', productivity: 95 },
  { name: 'Ethan D.', productivity: 88 },
];

const attendanceData = [
    { status: 'Present', value: 10 },
    { status: 'Late', value: 2 },
    { status: 'Absent', value: 1 },
];
const COLORS = ['hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--destructive))'];


const appUsageData = [
    { name: 'VS Code', hours: 45 },
    { name: 'Slack', hours: 15 },
    { name: 'Figma', hours: 25 },
    { name: 'Email', hours: 10 },
    { name: 'Other', hours: 5 },
]

const taskCompletionData = [
    { date: '2024-07-01', rate: 80 },
    { date: '2024-07-02', rate: 85 },
    { date: '2024-07-03', rate: 82 },
    { date: '2024-07-04', rate: 90 },
    { date: '2024-07-05', rate: 92 },
]


export default function ReportsPage() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2024, 0, 20),
    to: addDays(new Date(2024, 0, 20), 20),
  });
  
  const handleExportAll = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';

    // Section 1: Productivity Report
    csvContent += 'Team Productivity Report\n';
    csvContent += 'Name,Productivity (%)\n';
    productivityData.forEach(row => {
      csvContent += `${row.name},${row.productivity}\n`;
    });
    csvContent += '\n';

    // Section 2: Attendance Summary
    csvContent += 'Attendance Summary\n';
    csvContent += 'Status,Value\n';
    attendanceData.forEach(row => {
      csvContent += `${row.status},${row.value}\n`;
    });
    csvContent += '\n';
    
    // Section 3: Application Usage
    csvContent += 'Application Usage\n';
    csvContent += 'Application,Time Spent (hours)\n';
    appUsageData.forEach(row => {
        csvContent += `${row.name},${row.hours}\n`;
    });
    csvContent += '\n';

    // Section 4: Task Completion Rate
    csvContent += 'Task Completion Rate\n';
    csvContent += 'Date,Completion Rate (%)\n';
    taskCompletionData.forEach(row => {
        csvContent += `${row.date},${row.rate}\n`;
    });
    csvContent += '\n';

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'all_reports.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Reports & Analytics</CardTitle>
            <CardDescription>
              Analyze team performance and productivity trends.
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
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
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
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
             <Button onClick={handleExportAll}>
              <Download className="mr-2 h-4 w-4" /> Export All
            </Button>
          </div>
        </CardHeader>
      </Card>
      
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Employees" value="12" icon={Users} />
        <StatCard title="Avg. Productivity" value="86%" icon={Activity} />
        <StatCard title="Total Idle Hours" value="23h 15m" icon={Clock} />
        <StatCard title="Tasks Completed" value="128" icon={CheckCircle} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Team Productivity</CardTitle>
            <CardDescription>
              Productivity scores for each team member in the selected period.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productivityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} unit="%" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="productivity" name="Productivity" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Attendance Summary</CardTitle>
            <CardDescription>
              Overall attendance status for the selected period.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={attendanceData} cx="50%" cy="50%" labelLine={false} outerRadius={100} dataKey="value" nameKey="status" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {attendanceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Application Usage</CardTitle>
                <CardDescription>Total hours spent on top applications.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Application</TableHead>
                            <TableHead className="text-right">Time Spent (hours)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {appUsageData.map(app => (
                            <TableRow key={app.name}>
                                <TableCell>{app.name}</TableCell>
                                <TableCell className="text-right">{app.hours}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle>Task Completion Rate</CardTitle>
                <CardDescription>Percentage of tasks completed over time.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={taskCompletionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis unit="%" />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="rate" name="Completion Rate" stroke="var(--color-primary)" />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
