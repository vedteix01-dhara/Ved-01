
'use client';

import {
  Activity,
  ArrowLeft,
  Banknote,
  Briefcase,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { placeholderImages } from '@/lib/placeholder-images';

// Mock data - in a real app, this would be fetched based on employeeId
const employee = {
  id: 'EMP001',
  name: 'Alice Johnson',
  role: 'Frontend Developer',
  department: 'Engineering',
  email: 'alice.j@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, Anytown, USA',
  joiningDate: '2023-01-15',
  avatar: '1',
  attendance: {
    avgLogin: '09:05 AM',
    avgLogout: '05:30 PM',
    totalLeaves: 5,
    attendancePercentage: '98%',
  },
  financial: {
    pan: 'ABCDE...K',
    aadhaar: '**** **** 1234',
  },
  skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'],
  tasks: [
    {
      id: 'task-003',
      title: 'Fix responsive issues on the landing page',
      priority: 'Medium',
      progress: 75,
    },
    {
      id: 'task-005',
      title: 'Setup Storybook for component library',
      priority: 'Low',
      progress: 20,
    },
  ],
  recentActivity: [
    { time: '10:05 AM', activity: 'Logged In' },
    { time: '10:15 AM', activity: 'Started work on Task #003' },
    { time: '11:30 AM', activity: 'Screenshot captured' },
    { time: '01:00 PM', activity: 'Lunch Break' },
    { time: '02:00 PM', activity: 'Resumed work' },
  ],
};

export default function BossViewEmployeeProfilePage({
  params,
}: {
  params: { employeeId: string };
}) {
  // You can use params.employeeId to fetch real data
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
            <Link href="/boss/team-list">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={`https://picsum.photos/seed/${employee.avatar}/100/100`}
              />
              <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">{employee.name}</h1>
              <p className="text-muted-foreground">
                {employee.role} | ID: {employee.id}
              </p>
            </div>
          </div>
        </div>
        <div>
          <Button>Edit Profile</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <span>{employee.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span>{employee.phone}</span>
              </div>
              <div className="flex items-center gap-3 md:col-span-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span>{employee.address}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Assigned Tasks</CardTitle>
              <CardDescription>Current tasks assigned to {employee.name}.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Task</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Progress</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {employee.tasks.map(task => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium">{task.title}</TableCell>
                                <TableCell><Badge variant="outline">{task.priority}</Badge></TableCell>
                                <TableCell>
                                    <Progress value={task.progress} className="w-32" />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
           <Card>
                <CardHeader>
                    <CardTitle>Recent Activity Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="space-y-4">
                        {employee.recentActivity.map((act, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                                    <Clock className="h-4 w-4 text-secondary-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{act.activity}</p>
                                    <p className="text-xs text-muted-foreground">{act.time}</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-muted-foreground" />
                <span>{employee.department}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <span>Joined on {employee.joiningDate}</span>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Attendance Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Avg. Login Time</span>
                <span className="font-semibold">{employee.attendance.avgLogin}</span>
              </div>
               <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Avg. Logout Time</span>
                <span className="font-semibold">{employee.attendance.avgLogout}</span>
              </div>
               <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Attendance</span>
                <span className="font-semibold">{employee.attendance.attendancePercentage}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>Screenshot History</CardTitle>
                <CardDescription>A quick glance at recent screenshots.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-2">
                    {placeholderImages.slice(0, 4).map(img => (
                        <Image key={img.id} src={img.imageUrl} alt={img.description} width={150} height={85} className="rounded-md aspect-video object-cover" />
                    ))}
                </div>
                 <Button variant="outline" size="sm" className="w-full mt-4">View All Screenshots</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
