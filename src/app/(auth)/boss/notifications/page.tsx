
'use client';

import { useState } from 'react';
import {
  Bell,
  Briefcase,
  Camera,
  Check,
  ShieldAlert,
  CalendarCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';


const initialNotifications = [
  {
    id: 1,
    type: 'task',
    title: 'New task assigned: "Fix responsive issues"',
    message: 'Charlie Brown assigned you a new task.',
    time: '5m ago',
    read: false,
  },
  {
    id: 2,
    type: 'screenshot',
    title: 'Screenshot captured for Bob Williams',
    message: 'An idle-time screenshot was captured at 11:45 AM.',
    time: '15m ago',
    read: false,
  },
  {
    id: 3,
    type: 'alert',
    title: 'Idle time warning: Alice Johnson',
    message: 'Alice Johnson was idle for 12 minutes.',
    time: '45m ago',
    read: true,
  },
  {
    id: 4,
    type: 'task',
    title: 'Task completed: "Develop auth endpoints"',
    message: 'Ethan Davis marked the task as completed.',
    time: '1h ago',
    read: true,
  },
  {
    id: 5,
    type: 'system',
    title: 'System Update Successful',
    message: 'The monitoring agent has been updated to v2.3.1.',
    time: '2h ago',
    read: true,
  },
  {
    id: 6,
    type: 'attendance',
    title: 'Attendance Anomaly',
    message: 'Diana Miller logged in 45 minutes late.',
    time: '4h ago',
    read: false,
  },
];

const notificationIcons: Record<string, React.ReactNode> = {
  task: <Briefcase className="h-5 w-5" />,
  screenshot: <Camera className="h-5 w-5" />,
  alert: <ShieldAlert className="h-5 w-5" />,
  attendance: <CalendarCheck className="h-5 w-5" />,
  system: <Bell className="h-5 w-5" />,
};

const notificationColors: Record<string, string> = {
  task: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  screenshot: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  alert: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30',
  attendance: 'text-red-500 bg-red-100 dark:bg-red-900/30',
  system: 'text-gray-500 bg-gray-100 dark:bg-gray-800',
};

const filterMap: Record<string, string[]> = {
    all: ['task', 'screenshot', 'alert', 'attendance', 'system'],
    alerts: ['alert'],
    tasks: ['task'],
    system: ['system', 'screenshot', 'attendance'],
}

export default function BossNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const { toast } = useToast();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast({
      title: 'Notifications Updated',
      description: 'All notifications have been marked as read.',
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Review alerts, task updates, and system messages for your team. You have {unreadCount} unread message(s).
          </CardDescription>
        </div>
        <Button variant="outline" onClick={handleMarkAllAsRead} disabled={unreadCount === 0}>
            Mark All as Read
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>
          {Object.entries(filterMap).map(([tab, types]) => (
             <TabsContent key={tab} value={tab} className="mt-6">
                <div className="divide-y rounded-md border">
                {notifications
                  .filter((n) => types.includes(n.type))
                  .map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        'flex items-start gap-4 p-4 transition-colors hover:bg-muted/50',
                        !notification.read && 'bg-primary/5'
                      )}
                    >
                      <div
                        className={cn(
                          'mt-1 flex h-10 w-10 items-center justify-center rounded-full',
                          notificationColors[notification.type]
                        )}
                      >
                        {notificationIcons[notification.type]}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="font-semibold text-sm">
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {notification.message}
                        </p>
                      </div>
                       <div className="text-xs text-muted-foreground text-right space-y-2">
                        <p>{notification.time}</p>
                        {!notification.read && (
                             <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto rounded-full" onClick={() => handleMarkAsRead(notification.id)}>
                                <Check className="h-4 w-4" />
                            </Button>
                        )}
                       </div>
                    </div>
                  ))}
                  {notifications.filter((n) => types.includes(n.type)).length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                        No notifications in this category.
                    </div>
                  )}
                </div>
            </TabsContent>
          ))}
          <TabsContent value="unread" className="mt-6">
                <div className="divide-y rounded-md border">
                {notifications
                  .filter((n) => !n.read)
                  .map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        'flex items-start gap-4 p-4 transition-colors hover:bg-muted/50',
                        !notification.read && 'bg-primary/5'
                      )}
                    >
                      <div
                        className={cn(
                          'mt-1 flex h-10 w-10 items-center justify-center rounded-full',
                          notificationColors[notification.type]
                        )}
                      >
                        {notificationIcons[notification.type]}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="font-semibold text-sm">
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {notification.message}
                        </p>
                      </div>
                       <div className="text-xs text-muted-foreground text-right space-y-2">
                        <p>{notification.time}</p>
                        {!notification.read && (
                             <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto rounded-full" onClick={() => handleMarkAsRead(notification.id)}>
                                <Check className="h-4 w-4" />
                            </Button>
                        )}
                       </div>
                    </div>
                  ))}
                  {unreadCount === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                        No unread notifications.
                    </div>
                  )}
                </div>
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
