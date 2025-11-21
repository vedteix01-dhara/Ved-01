
'use client';

import * as React from 'react';
import {
  File,
  ListFilter,
  MoreHorizontal,
  PlusCircle,
  Search,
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
  DialogClose
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';


const employeeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  department: z.string().min(1, 'Department is required'),
  role: z.string().min(1, 'Role is required'),
});

type EmployeeFormValues = z.infer<typeof employeeSchema>;

const initialEmployees = [
  {
    name: 'Alice Johnson',
    employeeId: 'EMP001',
    email: 'alice.j@example.com',
    avatar: '1',
    department: 'Design',
    role: 'UI/UX Designer',
    status: 'Active',
    activeHours: '7h 15m',
  },
  {
    name: 'Bob Williams',
    employeeId: 'EMP002',
    email: 'bob.w@example.com',
    avatar: '2',
    department: 'Engineering',
    role: 'Backend Developer',
    status: 'Active',
    activeHours: '8h 2m',
  },
    {
    name: 'Charlie Brown',
    employeeId: 'EMP003',
    email: 'charlie.b@example.com',
    avatar: '3',
    department: 'Engineering',
    role: 'Frontend Developer',
    status: 'Idle',
    activeHours: '6h 30m',
  },
  {
    name: 'Diana Miller',
    employeeId: 'EMP004',
    email: 'diana.m@example.com',
    avatar: '4',
    department: 'QA',
    role: 'QA Tester',
    status: 'Offline',
    activeHours: '0h 0m',
  },
    {
    name: 'Ethan Davis',
    employeeId: 'EMP005',
    email: 'ethan.d@example.com',
    avatar: '5',
    department: 'DevOps',
    role: 'DevOps Engineer',
    status: 'Active',
    activeHours: '7h 55m',
  },
];


function AddEmployeeDialog({ onEmployeeAdd }: { onEmployeeAdd: (data: any) => void }) {
  const [open, setOpen] = React.useState(false);
  const { toast } = useToast();
  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
        name: '',
        email: '',
        department: '',
        role: '',
    }
  });

  const onSubmit = (data: EmployeeFormValues) => {
    toast({
      title: 'Employee Added',
      description: `Successfully added ${data.name} to the team.`,
    });
    const newEmployee = {
        ...data,
        employeeId: `EMP${String(Math.floor(Math.random() * 900) + 100)}`,
        avatar: String(Math.floor(Math.random() * 20) + 1),
        status: 'Offline',
        activeHours: '0h 0m'
    }
    onEmployeeAdd(newEmployee);
    form.reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
         <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add Employee
            </span>
          </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new employee to your team.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...form.register('name')} />
              {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...form.register('email')} />
              {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" {...form.register('department')} />
                    {form.formState.errors.department && <p className="text-sm text-destructive">{form.formState.errors.department.message}</p>}
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="role">Role</Label>
                     <Input id="role" {...form.register('role')} />
                    {form.formState.errors.role && <p className="text-sm text-destructive">{form.formState.errors.role.message}</p>}
                 </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Employee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


export default function TeamListPage() {
  const [employees, setEmployees] = React.useState(initialEmployees);

  const handleEmployeeAdd = (newEmployee: any) => {
    setEmployees(prev => [newEmployee, ...prev]);
  }

  const exportToCsv = () => {
    const headers = ['Name', 'Employee ID', 'Email', 'Department', 'Role', 'Status', 'Active Hours'];
    const rows = employees.map(emp => [
      emp.name,
      emp.employeeId,
      emp.email,
      emp.department,
      emp.role,
      emp.status,
      emp.activeHours,
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "employee_list.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <div className="relative flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name or ID..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
            />
          </div>
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <ListFilter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>
                Active
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Idle</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Offline</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-8 gap-1" onClick={exportToCsv}>
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <AddEmployeeDialog onEmployeeAdd={handleEmployeeAdd} />
        </div>
      </div>
      <Card className="mt-6">
          <CardHeader>
            <CardTitle>Employee List</CardTitle>
            <CardDescription>
              Manage your team members and view their activity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead className="hidden md:table-cell">Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Today’s Active Hours
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.employeeId}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage
                            src={`https://picsum.photos/seed/${employee.avatar}/40/40`}
                            alt={employee.name}
                          />
                          <AvatarFallback>
                            {employee.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid gap-0.5">
                            <span className="font-medium">{employee.name}</span>
                            <span className="text-xs text-muted-foreground">{employee.email}</span>
                        </div>
                      </div>
                    </TableCell>
                     <TableCell className="hidden md:table-cell">
                        <Badge variant="outline">{employee.department}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                            employee.status === 'Active' ? 'default' : 
                            employee.status === 'Idle' ? 'secondary' : 'outline'
                        } 
                        className={
                            employee.status === 'Active' ? 'bg-accent text-accent-foreground' : 
                            employee.status === 'Idle' ? 'bg-yellow-400/80 text-yellow-900' : ''
                        }>
                        {employee.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {employee.activeHours}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>View Timeline</DropdownMenuItem>
                          <DropdownMenuItem>View Screenshots</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Edit Employee</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Deactivate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </Tabs>
  );
}

    

    
