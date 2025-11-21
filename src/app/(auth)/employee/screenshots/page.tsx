'use client';

import { useState } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Search } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { placeholderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';

export default function EmployeeScreenshotsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Screenshots</CardTitle>
          <CardDescription>
            Review screenshots captured automatically for monitoring purposes.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-[280px] justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by time or app..."
                className="pl-8 sm:w-[300px]"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      {placeholderImages.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {placeholderImages.map((img) => (
            <Card key={img.id} className="group overflow-hidden">
              <CardContent className="p-0">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  width={400}
                  height={225}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={img.imageHint}
                />
              </CardContent>
              <div className="p-4">
                <p className="text-sm font-medium">
                  {new Date(img.timestamp).toLocaleTimeString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(img.timestamp).toLocaleDateString()}
                </p>
                <div className="mt-2 flex items-center justify-between">
                    <Badge variant="secondary">{img.appName}</Badge>
                    <Badge variant={img.activityLevel > 80 ? 'default' : 'outline'} className={img.activityLevel > 80 ? 'bg-accent text-accent-foreground' : ''}>
                        {img.activityLevel > 80 ? 'Active' : 'Idle'}
                    </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="flex h-64 w-full items-center justify-center">
            <div className="text-center">
                <h3 className="text-lg font-semibold">No Screenshots Found</h3>
                <p className="text-muted-foreground">There are no screenshots available for the selected date.</p>
                <Button variant="outline" className="mt-4">
                    Change Date
                </Button>
            </div>
        </Card>
      )}
    </div>
  );
}
