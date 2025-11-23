'use client';

import { InactivityOptimizer } from '@/components/admin/inactivity-optimizer';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

export default function PolicySettingsPage() {
  const { toast } = useToast();

  const handleSaveChanges = () => {
    toast({
      title: 'Policies Updated',
      description: 'Your changes to the policy settings have been saved.',
    });
  };

  return (
    <Tabs defaultValue="general">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="general">General Policies</TabsTrigger>
        <TabsTrigger value="optimizer">AI Optimizer</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <Card>
          <CardHeader>
            <CardTitle>General Policy Settings</CardTitle>
            <CardDescription>
              Configure global monitoring rules and data retention policies for
              your organization.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="retention-period">
                  Screenshot Retention Period
                </Label>
                <Select defaultValue="30">
                  <SelectTrigger id="retention-period">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="90">90 Days</SelectItem>
                    <SelectItem value="180">180 Days</SelectItem>
                    <SelectItem value="365">1 Year</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  How long to store screenshots before automatic deletion.
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="blur-screenshots" />
                <Label
                  htmlFor="blur-screenshots"
                  className="text-sm font-normal"
                >
                  Blur screenshots by default for privacy
                </Label>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="screenshot-frequency">
                  Screenshot Frequency (per hour)
                </Label>
                <Input
                  id="screenshot-frequency"
                  type="number"
                  defaultValue="6"
                />
                <p className="text-sm text-muted-foreground">
                  Number of screenshots to capture per employee per hour.
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="allow-delete" defaultChecked />
                <Label htmlFor="allow-delete" className="text-sm font-normal">
                  Allow employees to delete their own screenshots
                </Label>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="optimizer">
        <InactivityOptimizer />
      </TabsContent>
    </Tabs>
  );
}
