'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  User,
  Paperclip,
  Plus,
  Send,
  Clock,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { assignedTasks, taskDetails } from '@/lib/mock-data';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

export default function TaskTrackerPage({
  params,
}: {
  params: { taskId: string };
}) {
  const task = assignedTasks.find((t) => t.id === params.taskId);
  const details = taskDetails[params.taskId as keyof typeof taskDetails];

  if (!task || !details) {
    notFound();
  }
  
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


  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/employee/my-team">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{task.title}</h1>
          <p className="text-muted-foreground">{task.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Task Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Status</Label>
                        <Select defaultValue={task.status}>
                            <SelectTrigger>
                                <SelectValue placeholder="Set status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Not Started">Not Started</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Progress</Label>
                        <div className="flex items-center gap-2">
                             <Progress value={task.progress} />
                             <span className="text-sm font-medium">{task.progress}%</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Add Progress Update</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                    <Textarea placeholder="Add a comment about your progress..." />
                    <div className="flex items-center justify-between">
                        <Button variant="outline"><Paperclip className="mr-2 h-4 w-4" /> Attach File</Button>
                        <Button><Send className="mr-2 h-4 w-4" /> Post Update</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Activity Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative pl-6">
                        <div className="absolute left-6 h-full w-0.5 bg-border -translate-x-1/2"></div>
                        <div className="space-y-8">
                        {details.updates.map(update => (
                            <div key={update.id} className="flex items-start gap-4">
                                <div className="absolute left-6 mt-1.5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-background ring-4 ring-background">
                                     {update.type === 'status' && <CheckCircle2 className="h-5 w-5 text-blue-500" />}
                                     {update.type === 'comment' && <MessageSquare className="h-5 w-5 text-gray-500" />}
                                     {update.type === 'file' && <Paperclip className="h-5 w-5 text-green-500" />}
                                </div>
                                <div className="w-full pl-8">
                                    <p className="text-sm text-muted-foreground">{new Date(update.timestamp).toLocaleString()}</p>
                                    <p className="font-medium">{update.user}</p>
                                    <p className="text-sm">{update.comment}</p>
                                    {update.file && (
                                        <div className="mt-2">
                                            <Button variant="outline" size="sm">
                                                <Paperclip className="mr-2 h-4 w-4"/>
                                                {update.file.name} ({update.file.size})
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Task Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Assigned By</p>
                            <p className="font-medium">{task.assignedBy}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Start Date</p>
                            <p className="font-medium">{details.startDate}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Due Date</p>
                            <p className="font-medium">{task.dueDate}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge className={getPriorityBadgeClass(task.priority)}>{task.priority}</Badge>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Log Time</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label>Time Spent (hours)</Label>
                        <Input type="number" placeholder="e.g. 2.5" />
                     </div>
                     <Button className="w-full">Log Time</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
