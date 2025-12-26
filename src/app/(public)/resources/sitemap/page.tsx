
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

const sitemapSections = {
  mainNav: {
      title: 'Main Navigation',
      links: [
        { name: 'Sign Up', href: '/signup' },
        { name: 'Book a Demo', href: '/book-a-demo' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Download', href: '/download' },
        { name: 'Perks', href: '/perks' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Use Cases', href: '/use-cases' },
        { name: 'Affiliate Program', href: '/affiliate-program' },
        { name: 'About Us', href: '/about-us' },
        { name: 'Contact Us', href: '/contact-us' },
      ]
  },
  features: {
    title: 'Features',
    links: [
      { name: 'Automated Time Tracking', href: '/features/automated-time-tracking' },
      { name: 'Screenshots', href: '/features/screenshots' },
      { name: 'App & Website Tracking', href: '/features/app-website-tracking' },
      { name: 'Activity Level Tracking', href: '/features/activity-level-tracking' },
      { name: 'Real-Time Monitoring', href: '/features/real-time-monitoring' },
      { name: 'Timesheets and Approvals', href: '/features/timesheets-approvals' },
      { name: 'Payroll Tracking', href: '/features/payroll-tracking' },
      { name: 'Attendance Monitoring', href: '/features/attendance-monitoring' },
      { name: 'Shift Scheduling', href: '/features/shift-scheduling' },
      { name: 'Task Management', href: '/features/task-management' },
      { name: 'See All', href: '/features' },
    ]
  },
  product: {
    title: 'Product',
    links: [
      { name: 'Time Tracker with Screenshots', href: '/product/time-tracker-with-screenshots' },
      { name: 'Remote Employee Monitoring', href: '/product/remote-employee-monitoring' },
      { name: 'Employee Monitoring', href: '/product/employee-monitoring' },
      { name: 'Attendance Monitoring', href: '/product/attendance-monitoring' },
      { name: 'Employee Productivity Monitoring', href: '/product/employee-productivity-monitoring' },
      { name: 'Project and Task Management', href: '/product/project-task-management' },
      { name: 'Employee Timesheet Tracking', href: '/product/employee-timesheet-tracking' },
      { name: 'Employee Payroll Tracking', href: '/product/employee-payroll-tracking' },
      { name: 'WebWork AI', href: '/product/webwork-ai' },
      { name: 'Platforms', href: '/product/platforms' },
      { name: 'Windows', href: '/product/windows' },
      { name: 'Mac', href: '/product/mac' },
      { name: 'Linux', href: '/product/linux' },
    ]
  },
  resources: {
    title: 'Resources',
    links: [
      { name: 'FAQ', href: '/resources/faq' },
      { name: 'Help Center', href: '/resources/help-center' },
      { name: 'Feature Requests', href: '/resources/feature-requests' },
      { name: 'Reviews', href: '/resources/reviews' },
      { name: 'Press Kit', href: '/resources/press-kit' },
      { name: 'Roadmap', href: '/resources/roadmap' },
      { name: 'Status', href: '/resources/status' },
      { name: 'Sitemap', href: '/resources/sitemap' },
      { name: 'Blog', href: '/resources/blog' },
      { name: 'Resources', href: '/resources' },
      { name: 'Rest API', href: '/resources/rest-api' },
    ]
  },
  integrations: {
    title: 'Integrations',
    links: [
      { name: 'Deel', href: '/integrations/deel' },
      { name: 'PayPal', href: '/integrations/paypal' },
      { name: 'Wise', href: '/integrations/wise' },
      { name: 'Payoneer', href: '/integrations/payoneer' },
      { name: 'Xero', href: '/integrations/xero' },
      { name: 'Zoho', href: '/integrations/zoho' },
      { name: 'Google Workspace', href: '/integrations/google-workspace' },
      { name: 'Azure DevOps', href: '/integrations/azure-devops' },
      { name: 'Teamwork', href: '/integrations/teamwork' },
      { name: 'Todoist', href: '/integrations/todoist' },
      { name: 'See All', href: '/integrations' },
    ]
  },
  compare: {
    title: 'Compare',
    links: [
      { name: 'vs Hubstaff', href: '/compare/hubstaff' },
      { name: 'vs Time Doctor', href: '/compare/time-doctor' },
      { name: 'vs Clockify', href: '/compare/clockify' },
      { name: 'vs Toggl', href: '/compare/toggl' },
      { name: 'vs TimeCamp', href: '/compare/timecamp' },
      { name: 'vs RescueTime', href: '/compare/rescuetime' },
      { name: 'vs ClickUp', href: '/compare/clickup' },
      { name: 'vs Harvest', href: '/compare/harvest' },
      { name: 'vs Jibble', href: '/compare/jibble' },
      { name: 'vs Insightful', href: '/compare/insightful' },
      { name: 'See All', href: '/compare' },
    ]
  }
};


export default function SitemapPage() {
  const { mainNav, ...linkSections } = sitemapSections;

  return (
    <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold font-headline mb-8 text-center">Sitemap</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {Object.values(sitemapSections).map((section) => (
                    <div key={section.title} className="space-y-3">
                        <h2 className="font-headline text-xl font-semibold mb-3 border-b pb-2">{section.title}</h2>
                        <ul className="space-y-2">
                            {section.links.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}
