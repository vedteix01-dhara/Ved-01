
import Link from 'next/link';
import { Shield, Twitter, Facebook, Linkedin } from 'lucide-react';

const footerLinks = {
    'Main Navigation': [
        { name: 'Sign Up', href: '/signup' },
        { name: 'Book a Demo', href: '#' },
        { name: 'Pricing', href: '#' },
        { name: 'Download', href: '#' },
        { name: 'Perks', href: '#' },
        { name: 'Case Studies', href: '#' },
        { name: 'Use Cases', href: '#' },
        { name: 'Affiliate Program', href: '#' },
        { name: 'About Us', href: '#' },
        { name: 'Contact Us', href: '#' },
    ],
    'Features': [
        { name: 'Automated Time Tracking', href: '#' },
        { name: 'Screenshots', href: '#' },
        { name: 'App & Website Tracking', href: '#' },
        { name: 'Activity Level Tracking', href: '#' },
        { name: 'Real-Time Monitoring', href: '#' },
        { name: 'Timesheets and Approvals', href: '#' },
        { name: 'Payroll Tracking', href: '#' },
        { name: 'Attendance Monitoring', href: '#' },
        { name: 'Shift Scheduling', href: '#' },
        { name: 'Task Management', href: '#' },
        { name: 'See All →', href: '#' },
    ],
    'Product': [
        { name: 'Time Tracker with Screenshots', href: '#' },
        { name: 'Remote Employee Monitoring', href: '#' },
        { name: 'Employee Monitoring', href: '#' },
        { name: 'Attendance Monitoring', href: '#' },
        { name: 'Employee Productivity Monitoring', href: '#' },
        { name: 'Project and Task Management', href: '#' },
        { name: 'Employee Timesheet Tracking', href: '#' },
        { name: 'Employee Payroll Tracking', href: '#' },
        { name: 'WebWork AI', href: '#' },
        { name: 'Platforms', href: '#' },
        { name: 'Windows', href: '#' },
        { name: 'Mac', href: '#' },
        { name: 'Linux', href: '#' },
    ],
    'Resources': [
        { name: 'FAQ', href: '#' },
        { name: 'Help Center', href: '#' },
        { name: 'Feature Requests', href: '#' },
        { name: 'Reviews', href: '#' },
        { name: 'Press Kit', href: '#' },
        { name: 'Roadmap', href: '#' },
        { name: 'Status', href: '#' },
        { name: 'Sitemap', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Resources', href: '#' },
        { name: 'Rest API', href: '#' },
    ],
    'Integrations': [
        { name: 'Deel', href: '#' },
        { name: 'PayPal', href: '#' },
        { name: 'Wise', href: '#' },
        { name: 'Payoneer', href: '#' },
        { name: 'Xero', href: '#' },
        { name: 'Zoho', href: '#' },
        { name: 'Google Workspace', href: '#' },
        { name: 'Azure DevOps', href: '#' },
        { name: 'Teamwork', href: '#' },
        { name: 'Todoist', href: '#' },
        { name: 'See All →', href: '#' },
    ],
    'Compare': [
        { name: 'vs Hubstaff', href: '#' },
        { name: 'vs Time Doctor', href: '#' },
        { name: 'vs Clockify', href: '#' },
        { name: 'vs Toggl', href: '#' },
        { name: 'vs TimeCamp', href: '#' },
        { name: 'vs RescueTime', href: '#' },
        { name: 'vs ClickUp', href: '#' },
        { name: 'vs Harvest', href: '#' },
        { name: 'vs Jibble', href: '#' },
        { name: 'vs Insightful', href: '#' },
        { name: 'See All →', href: '#' },
    ],
};

const socialLinks = [
    { icon: <Twitter className="h-5 w-5" />, href: '#' },
    { icon: <Facebook className="h-5 w-5" />, href: '#' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#' },
];


export function LandingFooter() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-headline font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center gap-4">
                 <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                        <Shield className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="font-headline text-xl font-semibold">SentinelWatch</span>
                </Link>
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SentinelWatch. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
                {socialLinks.map((link, i) => (
                    <Link key={i} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {link.icon}
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
