'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MoreVertical,
  PlusCircle,
  Users,
  UserCheck,
} from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { teams as initialTeams, myTeamMembers } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const teamSchema = z.object({
  name: z.string().min(2, { message: "Team name must be at least 2 characters." }),
  description: z.string().min(1, { message: "Description is required." }),
  manager: z.string().min(1, { message: "Please select a manager." }),
});

type TeamFormValues = z.infer<typeof teamSchema>;

function AddTeamDialog({ onTeamAdd }: { onTeamAdd: (data: any) => void }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm<TeamFormValues>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      name: '',
      description: '',
    }
  });

  const onSubmit = (data: TeamFormValues) => {
    const manager = myTeamMembers.find(m => m.name === data.manager);
    const newTeam = {
      id: `team-${data.name.toLowerCase().replace(/\s/g, '-')}`,
      name: data.name,
      description: data.description,
      manager: data.manager,
      managerAvatar: manager?.avatar || String(Math.floor(Math.random() * 20) + 1),
      memberCount: 1,
      activeMembers: 0,
      productivity: 0,
      members: [],
    };
    onTeamAdd(newTeam);
    toast({
      title: 'Team Created',
      description: `The "${data.name}" team has been successfully created.`,
    });
    form.reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Team
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Team</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new team.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Team Name</Label>
              <Input id="name" {...form.register('name')} />
              {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...form.register('description')} />
              {form.formState.errors.description && <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="manager">Assign Manager</Label>
               <Select onValueChange={(value) => form.setValue('manager', value)}>
                  <SelectTrigger>
                      <SelectValue placeholder="Select a manager" />
                  </SelectTrigger>
                  <SelectContent>
                      {myTeamMembers.map(member => (
                          <SelectItem key={member.id} value={member.name}>{member.name}</SelectItem>
                      ))}
                  </SelectContent>
              </Select>
              {form.formState.errors.manager && <p className="text-sm text-destructive">{form.formState.errors.manager.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create Team</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


export default function TeamManagementPage() {
  const [teams, setTeams] = useState(initialTeams);

  const handleTeamAdd = (newTeam: any) => {
    setTeams(prev => [newTeam, ...prev]);
  }

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold">Team Management</h1>
            <p className="text-muted-foreground">
                Create, organize, and manage teams within your organization.
            </p>
        </div>
        <AddTeamDialog onTeamAdd={handleTeamAdd} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <Card key={team.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="space-y-1.5">
                <CardTitle>{team.name}</CardTitle>
                <CardDescription>{team.description}</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/admin/teams/${team.id}`}>View Details</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>Edit Team</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete Team
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{team.memberCount} Members</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <UserCheck className="h-4 w-4" />
                <span>{team.activeMembers} Active</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">
                    Productivity
                    </p>
                    <Badge variant="outline">{team.productivity}%</Badge>
                </div>
                <Progress value={team.productivity} aria-label={`${team.productivity}% productivity`} />
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://picsum.photos/seed/${team.managerAvatar}/40/40`} alt={team.manager} />
                  <AvatarFallback>{team.manager.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">
                    {team.manager}
                  </p>
                  <p className="text-xs text-muted-foreground">Manager</p>
                </div>
              </div>
              <Button variant="secondary" size="sm" asChild>
                <Link href={`/admin/teams/${team.id}`}>Manage</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}