'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Upload } from 'lucide-react';

export default function EmployeeProfilePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src="https://picsum.photos/seed/user-avatar/200/200" />
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-3xl">Alex Ray</CardTitle>
                <CardDescription>
                  Employee ID: EMP007 | Joined on: 15 Jan 2023
                </CardDescription>
              </div>
            </div>
            <Button>Edit Profile</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex flex-col">
              <span className="text-muted-foreground">Department</span>
              <span className="font-semibold">Frontend Development</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Email</span>
              <span className="font-semibold">alex.ray@sentinel.watch</span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground">Phone Number</span>
              <span className="font-semibold">+1 234 567 8900</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <Card>
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
              <CardDescription>Your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input readOnly defaultValue="Alex Ray" />
                </div>
                <div className="space-y-2">
                    <Label>Date of Birth</Label>
                    <Input readOnly defaultValue="1995-08-22" />
                </div>
                <div className="space-y-2">
                    <Label>Gender</Label>
                    <Input readOnly defaultValue="Male" />
                </div>
                 <div className="space-y-2">
                    <Label>Blood Group</Label>
                    <Input readOnly defaultValue="B+" />
                </div>
                 <div className="space-y-2">
                    <Label>Mobile Number</Label>
                    <Input readOnly defaultValue="+1 234 567 8900" />
                </div>
                 <div className="space-y-2">
                    <Label>Alternate Mobile Number</Label>
                    <Input readOnly defaultValue="+1 234 567 8901" />
                </div>
                 <div className="space-y-2 md:col-span-2">
                    <Label>Permanent Address</Label>
                    <Input readOnly defaultValue="123 Main St, Anytown, USA 12345" />
                </div>
                 <div className="space-y-2 md:col-span-2">
                    <Label>Current Address</Label>
                    <Input readOnly defaultValue="456 Oak Ave, Anytown, USA 12345" />
                </div>
                 <div className="space-y-2">
                    <Label>Emergency Contact Name</Label>
                    <Input readOnly defaultValue="Jane Doe" />
                </div>
                 <div className="space-y-2">
                    <Label>Emergency Contact Number</Label>
                    <Input readOnly defaultValue="+1 987 654 3210" />
                </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Financial Details</CardTitle>
              <CardDescription>Your bank and tax information.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Bank Account Holder Name</Label>
                    <Input readOnly defaultValue="Alex Ray" />
                </div>
                 <div className="space-y-2">
                    <Label>Bank Account Number</Label>
                    <Input readOnly defaultValue="**** **** 1234" />
                </div>
                 <div className="space-y-2">
                    <Label>IFSC Code</Label>
                    <Input readOnly defaultValue="BANK0001234" />
                </div>
                <div className="space-y-2">
                    <Label>Bank Name</Label>
                    <Input readOnly defaultValue="Global Trust Bank" />
                </div>
                 <div className="space-y-2">
                    <Label>PAN Number</Label>
                    <Input readOnly defaultValue="ABCDE****K" />
                </div>
                <div className="space-y-2">
                    <Label>Aadhaar Number</Label>
                    <Input readOnly defaultValue="**** **** 8765" />
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Other Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>Skills & Expertise</Label>
                    <Input readOnly defaultValue="React, Next.js, TypeScript, TailwindCSS" />
                </div>
                <div className="space-y-2">
                    <Label>LinkedIn Profile</Label>
                    <Input readOnly defaultValue="https://linkedin.com/in/alexray" />
                </div>
                <div className="space-y-2">
                    <Label>GitHub Profile</Label>
                    <Input readOnly defaultValue="https://github.com/alexray" />
                </div>
                 <Separator />
                 <div className="space-y-2">
                    <Label>Resume</Label>
                    <Button variant="outline" className="w-full justify-start text-muted-foreground">
                        <Upload className="mr-2 h-4 w-4" />
                        <span>alex-ray-resume.pdf</span>
                    </Button>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
