import { StatCard } from '@/components/shared/stat-card';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components://components/ui/table';
import { Activity, Building, ShieldCheck, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const recentActivity = [
    { user: 'Alice Johnson', avatar: '1', role: 'Employee', action: 'Logged in', time: '2m ago' },
    { user: 'Bob Williams', avatar: '2', role: 'Employee', action: 'Flagged a screenshot', time: '5m ago' },
    { user: 'Charlie (Boss)', avatar: '3', role: 'Boss', action: 'Viewed team timeline', time: '10m ago' },
    { user: 'David Clark', avatar: '6', role: 'Admin', action: 'Updated policy', time: '1h ago' },
    { user: 'Eve Adams', avatar: '7', role: 'Employee', action: 'Logged out', time: '2h ago' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Users" value="1,254" icon={Users} description="+20 since last month" />
        <StatCard title="Active Sessions" value="98" icon={Activity} />
        <StatCard title="Departments" value="15" icon={Building} />
        <StatCard title="Policy Compliance" value="99.8%" icon={ShieldCheck} />
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Recent User Activity</CardTitle>
            <CardDescription>A log of recent significant actions taken by users.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentActivity.map((activity, index) => (
                        <TableRow key={index}>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={`https://picsum.photos/seed/${activity.avatar}/40/40`} alt={activity.user} />
                                        <AvatarFallback>{activity.user.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{activity.user}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline">{activity.role}</Badge>
                            </TableCell>
                            <TableCell>{activity.action}</TableCell>
                            <TableCell className="text-right">{activity.time}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
