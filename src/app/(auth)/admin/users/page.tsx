
import {
  File,
  ListFilter,
  PlusCircle,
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

type User = {
  name: string;
  email: string;
  avatar: string;
  role: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
};

const users: User[] = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    avatar: '10',
    role: 'Employee',
    status: 'Active',
    lastLogin: '2023-06-23',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    avatar: '11',
    role: 'Boss',
    status: 'Active',
    lastLogin: '2023-06-24',
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    avatar: '12',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2023-06-25',
  },
  {
    name: 'William Kim',
    email: 'will@email.com',
    avatar: '13',
    role: 'Employee',
    status: 'Inactive',
    lastLogin: '2023-06-26',
  },
  {
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    avatar: '14',
    role: 'Super Admin',
    status: 'Active',
    lastLogin: '2023-06-27',
  },
];

const adminRoles = ['Admin', 'Super Admin'];
const activeUsers = users.filter((user) => user.status === 'Active');
const inactiveUsers = users.filter((user) => user.status === 'Inactive');
const adminUsers = users.filter((user) => adminRoles.includes(user.role));

function UserTable({ users }: { users: User[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="hidden md:table-cell">Status</TableHead>
          <TableHead className="hidden md:table-cell">Last Login</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.email}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage
                    src={`https://picsum.photos/seed/${user.avatar}/40/40`}
                    alt={user.name}
                  />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-0.5">
                  <span className="font-medium">{user.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {user.email}
                  </span>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="outline">{user.role}</Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <Badge
                variant={user.status === 'Active' ? 'default' : 'secondary'}
                className={
                  user.status === 'Active'
                    ? 'bg-accent text-accent-foreground'
                    : ''
                }
              >
                {user.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {user.lastLogin}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Disable</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function UserManagementPage() {
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
          <TabsTrigger value="admins" className="hidden sm:flex">
            Admins
          </TabsTrigger>
        </TabsList>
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
              <DropdownMenuLabel>Filter by role</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>Employee</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Boss</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Admin</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Super Admin</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add User
            </span>
          </Button>
        </div>
      </div>
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            Manage all users in your organization, assign roles, and view their
            status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TabsContent value="all">
            <UserTable users={users} />
          </TabsContent>
          <TabsContent value="active">
            <UserTable users={activeUsers} />
          </TabsContent>
          <TabsContent value="inactive">
            <UserTable users={inactiveUsers} />
          </TabsContent>
          <TabsContent value="admins">
            <UserTable users={adminUsers} />
          </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}
