
'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Clock,
  Computer,
  Flag,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';

export default function ScreenshotViewerPage({
  params,
}: {
  params: { id: string };
}) {
  const screenshot = placeholderImages.find((img) => img.id === params.id);

  if (!screenshot) {
    notFound();
  }

  const {
    imageUrl,
    description,
    employee,
    timestamp,
    activityLevel,
    appName,
  } = screenshot;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <Button asChild variant="outline" size="sm">
          <Link href="/boss">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={imageUrl}
                alt={`Screenshot for ${employee}`}
                width={1280}
                height={720}
                className="aspect-video w-full object-cover"
              />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Screenshot Details</CardTitle>
              <CardDescription>
                Information about this captured moment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={`https://picsum.photos/seed/${employee.replace(/\s/g, '')}/40/40`} />
                  <AvatarFallback>{employee.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{employee}</p>
                  <p className="text-sm text-muted-foreground">
                    Captured from {description}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{new Date(timestamp).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{new Date(timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Computer className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Application: <Badge variant="secondary">{appName}</Badge>
                  </span>
                </div>
              </div>
            </CardContent>
            <CardContent>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="w-full">
                        Actions <ChevronDown className="ml-2 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem>
                        <Flag className="mr-2 h-4 w-4" />
                        Flag for Review
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Add Comment
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Screenshot
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
