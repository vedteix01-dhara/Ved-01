'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Users,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { myTeamMembers, assignedTasks } from '@/lib/mock-data';

export default function MyTeamPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTeamMembers = myTeamMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700';
      case 'Not Started':
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };


  return (
    <Tabs defaultValue="team-members">
      <div className="flex items-center justify-between gap-4">
        <TabsList>
          <TabsTrigger value="team-members">
            <Users className="mr-2" /> Team Members
          </TabsTrigger>
          <TabsTrigger value="my-tasks">
            <Briefcase className="mr-2" /> My Tasks
          </TabsTrigger>
        </TabsList>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members by name or ID..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <TabsContent value="team-members" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Team</CardTitle>
            <CardDescription>
              Members of the product development team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTeamMembers.length > 0 ? (
                filteredTeamMembers.map((member) => (
                  <Card key={member.id}>
                    <CardContent className="flex items-center gap-4 pt-6">
                      <Avatar className="h-16 w-16">
                        <AvatarImage
                          src={`https://picsum.photos/seed/${member.avatar}/100/100`}
                          alt={member.name}
                        />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="font-bold text-lg">{member.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {member.role}
                        </p>
                        <Badge
                          variant={
                            member.status === 'Online' ? 'default' : 'secondary'
                          }
                          className={member.status === 'Online' ? 'bg-accent text-accent-foreground' : member.status === 'Idle' ? 'bg-yellow-400' : ''}
                        >
                          {member.status}
                        </Badge>
                      </div>
                    </CardContent>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                        <div>
                            <strong>ID:</strong> {member.employeeId}
                        </div>
                         <div>
                            <strong>Email:</strong> {member.email}
                        </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center text-muted-foreground">
                  No members found.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="my-tasks" className="mt-6">
        <Card>
            <CardHeader>
                <CardTitle>My Assigned Tasks</CardTitle>
                <CardDescription>Tasks assigned to you by your team members.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Task</TableHead>
                            <TableHead>Assigned By</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {assignedTasks.map(task => (
                            <TableRow key={task.id}>
                                <TableCell className="font-medium">{task.title}</TableCell>
                                <TableCell>{task.assignedBy}</TableCell>
                                <TableCell>
                                    <Badge className={getPriorityBadgeClass(task.priority)}>{task.priority}</Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge className={getStatusBadgeClass(task.status)}>{task.status}</Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={task.progress} className="w-24" />
                                        <span className="text-xs text-muted-foreground">{task.progress}%</span>
                                    </div>
                                </TableCell>
                                <TableCell>{task.dueDate}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/employee/my-team/${task.id}`}>
                                            Open Tracker <ChevronRight className="ml-1 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
