'use client';

import {
  Bell,
  Briefcase,
  Camera,
  Check,
  ShieldAlert,
  X,
} from 'lucide-react';
import { Button } from '../ui/button';
import {
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from '../ui/sheet';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

const notifications = [
  {
    id: 1,
    type: 'task',
    title: 'New task assigned',
    message: 'Charlie Brown assigned you "Fix responsive issues".',
    time: '5m ago',
    read: false,
  },
  {
    id: 2,
    type: 'screenshot',
    title: 'Screenshot captured',
    message: 'A screenshot was captured at 11:45 AM.',
    time: '15m ago',
    read: false,
  },
  {
    id: 3,
    type: 'alert',
    title: 'Idle time warning',
    message: 'You were idle for 8 minutes.',
    time: '45m ago',
    read: true,
  },
  {
    id: 4,
    type: 'task',
    title: 'Task updated',
    message: 'Bob Williams completed "Develop auth endpoints".',
    time: '1h ago',
    read: true,
  },
  {
    id: 5,
    type: 'system',
    title: 'System Update',
    message: 'A new version of the monitoring agent is available.',
    time: '2h ago',
    read: true,
  },
  {
    id: 6,
    type: 'screenshot',
    title: 'Screenshot captured',
    message: 'A screenshot was captured at 09:30 AM.',
    time: '3h ago',
    read: true,
  },
];

const notificationIcons: Record<string, React.ReactNode> = {
  task: <Briefcase className="h-5 w-5" />,
  screenshot: <Camera className="h-5 w-5" />,
  alert: <ShieldAlert className="h-5 w-5" />,
  system: <Bell className="h-5 w-5" />,
};

const notificationColors: Record<string, string> = {
  task: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  screenshot: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  alert: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30',
  system: 'text-gray-500 bg-gray-100 dark:bg-gray-800',
};

export function NotificationPanel() {
  return (
    <div className="flex h-full flex-col">
      <SheetHeader className="p-4 border-b">
        <SheetTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notifications
        </SheetTitle>
        <SheetDescription className="flex items-center justify-between">
          <span>You have {notifications.filter(n => !n.read).length} unread messages.</span>
          <Button variant="link" className="text-xs p-0 h-auto">
            Mark all as read
          </Button>
        </SheetDescription>
      </SheetHeader>
      <Tabs defaultValue="all" className="flex-1 flex flex-col">
        <TabsList className="m-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
        </TabsList>
        <ScrollArea className="flex-1">
          <TabsContent value="all" className="m-0">
            <div className="divide-y">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    'flex items-start gap-4 p-4 transition-colors hover:bg-muted/50',
                    !notification.read && 'bg-primary/5'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full',
                      notificationColors[notification.type]
                    )}
                  >
                    {notificationIcons[notification.type]}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      {notification.time}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="flex items-center h-full">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Check className="h-4 w-4" />
                        </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="unread" className="m-0">
             <div className="divide-y">
              {notifications.filter(n => !n.read).map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    'flex items-start gap-4 p-4 transition-colors hover:bg-muted/50',
                    !notification.read && 'bg-primary/5'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full',
                      notificationColors[notification.type]
                    )}
                  >
                    {notificationIcons[notification.type]}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      {notification.time}
                    </p>
                  </div>
                   <div className="flex items-center h-full">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Check className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              ))}
               {notifications.filter(n => !n.read).length === 0 && (
                <div className="text-center text-muted-foreground p-8">
                    <p>No unread notifications.</p>
                </div>
               )}
            </div>
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
