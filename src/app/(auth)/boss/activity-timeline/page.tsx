
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  ChevronDown,
  Clock,
  Computer,
  Loader2,
  Mouse,
  Type,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { placeholderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const employees = [
  { id: '1', name: 'Alice Johnson', avatar: '1' },
  { id: '2', name: 'Bob Williams', avatar: '2' },
  { id: '3', name: 'Charlie Brown', avatar: '3' },
];

const initialTimelineData = [
  {
    type: 'screenshot',
    time: '10:05 AM',
    employee: 'Alice Johnson',
    image: placeholderImages[0],
  },
  {
    type: 'event',
    time: '10:10 AM',
    icon: Mouse,
    title: 'High Mouse Activity',
    description: 'Detected 120 clicks in one minute.',
    color: 'text-green-500',
  },
  {
    type: 'event',
    time: '10:22 AM',
    icon: Type,
    title: 'High Keyboard Activity',
    description: 'Detected 450 keystrokes in one minute.',
    color: 'text-green-500',
  },
  {
    type: 'screenshot',
    time: '10:35 AM',
    employee: 'Alice Johnson',
    image: placeholderImages[1],
  },
  {
    type: 'event',
    time: '10:45 AM',
    icon: Clock,
    title: 'Inactivity Detected',
    description: 'No activity for 5 minutes.',
    color: 'text-yellow-500',
  },
  {
    type: 'event',
    time: '11:00 AM',
    icon: Computer,
    title: 'Application Switch',
    description: 'Switched to "Figma"',
    color: 'text-blue-500',
  },
  {
    type: 'screenshot',
    time: '11:15 AM',
    employee: 'Alice Johnson',
    image: placeholderImages[2],
  },
];

// Function to shuffle array and regenerate timeline data
const generateNewTimeline = (employee: {name: string, avatar: string}) => {
    // simple shuffle
    const shuffledImages = [...placeholderImages].sort(() => 0.5 - Math.random());
    return initialTimelineData.map((item, index) => {
        if (item.type === 'screenshot') {
            return { ...item, image: shuffledImages[index % shuffledImages.length], employee: employee.name };
        }
        return item;
    }).sort((a, b) => new Date(`1970/01/01 ${a.time}`).getTime() - new Date(`1970/01/01 ${b.time}`).getTime());
}


export default function ActivityTimelinePage() {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [timelineData, setTimelineData] = useState(initialTimelineData);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setDate(new Date());
  }, []);

  const handleLoadTimeline = () => {
    setIsLoading(true);
    setTimelineData([]);

    setTimeout(() => {
        if (date) {
            const newData = generateNewTimeline(selectedEmployee);
            setTimelineData(newData);
            setIsLoading(false);
            toast({
                title: 'Timeline Updated',
                description: `Showing activity for ${selectedEmployee.name} on ${format(date, 'PPP')}.`
            });
        }
    }, 1500);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
          <CardDescription>
            Review a detailed, time-stamped log of employee activity and
            screenshots.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="flex items-center gap-4">
            <Select
              defaultValue={selectedEmployee.id}
              onValueChange={(id) =>
                setSelectedEmployee(
                  employees.find((e) => e.id === id) || employees[0]
                )
              }
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select employee" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((emp) => (
                  <SelectItem key={emp.id} value={emp.id}>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={`https://picsum.photos/seed/${emp.avatar}/40/40`}
                        />
                        <AvatarFallback>{emp.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{emp.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-[240px] justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => setDate(d || new Date())}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <Button onClick={handleLoadTimeline} disabled={isLoading || !date}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ArrowRight className="mr-2 h-4 w-4" />}
            {isLoading ? "Loading..." : "Load Timeline"}
          </Button>
        </CardContent>
      </Card>

      <div className="relative pl-6">
        <div className="absolute left-6 h-full w-0.5 bg-border -translate-x-1/2"></div>
        {isLoading ? (
            <div className="space-y-8">
                {[...Array(5)].map((_, index) => (
                     <div key={index} className="flex items-start gap-4">
                         <div className="absolute left-6 mt-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-background ring-4 ring-background">
                            <Skeleton className="h-8 w-8 rounded-full" />
                         </div>
                         <div className="w-full pl-8">
                            <Skeleton className="h-4 w-24 mb-2" />
                            <Skeleton className="h-48 w-full" />
                         </div>
                     </div>
                ))}
            </div>
        ) : timelineData.length > 0 ? (
            <div className="space-y-8">
            {timelineData.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                <div className="absolute left-6 mt-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-background ring-4 ring-background">
                    {item.type === 'screenshot' ? (
                    <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://picsum.photos/seed/${selectedEmployee.avatar}/40/40`} />
                            <AvatarFallback>{selectedEmployee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    ) : (
                    <item.icon className={cn('h-5 w-5', item.color)} />
                    )}
                </div>
                <div className="w-full pl-8">
                    <p className="text-sm text-muted-foreground">{item.time}</p>
                    {item.type === 'screenshot' ? (
                    <Card className="mt-2 overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between p-3">
                        <p className="text-sm font-medium">
                            Screenshot captured for {item.employee}
                        </p>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem>Flag for Review</DropdownMenuItem>
                            <DropdownMenuItem>Add Comment</DropdownMenuItem>
                            <DropdownMenuItem>Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </CardHeader>
                        <CardContent className="p-0">
                        <Image
                            src={item.image.imageUrl}
                            alt={item.image.description}
                            width={800}
                            height={450}
                            className="aspect-video w-full object-cover"
                        />
                        </CardContent>
                    </Card>
                    ) : (
                    <div className="mt-1">
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">
                        {item.description}
                        </p>
                    </div>
                    )}
                </div>
                </div>
            ))}
            </div>
        ) : (
            <div className="flex justify-center items-center h-64">
                <p className="text-muted-foreground">No activity to display for the selected criteria.</p>
            </div>
        )}
      </div>
    </div>
  );
}
