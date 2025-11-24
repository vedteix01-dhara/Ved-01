
import { StatCard } from '@/components/shared/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Users, ShieldCheck, Activity } from 'lucide-react';

export default function OrganizerDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Teams" value="8" icon={Users} description="+1 since last week" />
        <StatCard title="Total Employees" value="124" icon={Building} />
        <StatCard title="Overall Productivity" value="88%" icon={Activity} />
        <StatCard title="Policy Compliance" value="97.5%" icon={ShieldCheck} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Organizer!</CardTitle>
          <CardDescription>This is your central hub for managing your organization.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>From here, you can manage teams, oversee productivity, and configure settings for your entire organization.</p>
        </CardContent>
      </Card>
    </div>
  );
}
