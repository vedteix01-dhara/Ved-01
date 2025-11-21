
'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Expand,
  History,
  PlayCircle,
  Search,
  MoreVertical,
} from 'lucide-react';
import { liveViewEmployees } from '@/lib/mock-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function LiveViewPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = liveViewEmployees.filter((employee) =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-accent text-accent-foreground';
      case 'Idle':
        return 'bg-yellow-400/80 text-yellow-900';
      case 'Offline':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-gray-100 dark:bg-gray-700';
    }
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Live Screen Previews</CardTitle>
          <CardDescription>
            View a real-time feed of your team's screens. Previews refresh
            every 30 seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search employee by name..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredEmployees.map((employee) => (
          <Card key={employee.id} className="group overflow-hidden">
            <CardContent className="relative p-0">
              <Image
                src={employee.screenUrl}
                alt={`Live view of ${employee.name}'s screen`}
                width={600}
                height={338}
                className="aspect-video w-full object-cover"
                data-ai-hint="desktop screen"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                 <Button size="icon" variant="secondary" className="h-12 w-12 rounded-full">
                    <Expand className="h-6 w-6" />
                 </Button>
              </div>
               <div className="absolute top-2 right-2">
                <Badge className={getStatusBadgeClass(employee.status)}>
                  {employee.status}
                </Badge>
              </div>
            </CardContent>
            <CardHeader className="flex flex-row items-center justify-between p-4">
               <div className="flex items-center gap-3">
                 <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://picsum.photos/seed/${employee.avatar}/40/40`} />
                    <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{employee.name}</p>
                    <p className="text-xs text-muted-foreground">{employee.role}</p>
                  </div>
               </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem><Expand className="mr-2 h-4 w-4" /> View Fullscreen</DropdownMenuItem>
                        <DropdownMenuItem><History className="mr-2 h-4 w-4" /> View History</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
