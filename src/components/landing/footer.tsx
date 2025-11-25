
import Link from 'next/link';
import { Shield, Twitter, Facebook, Linkedin, Globe, Phone, Youtube, Star } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const footerSections = {
  webwork: {
    description: "An intelligent workforce monitoring and productivity management solution.",
    socials: [
      { name: 'Twitter', icon: <Twitter className="h-5 w-5" />, href: '#' },
      { name: 'Facebook', icon: <Facebook className="h-5 w-5" />, href: '#' },
      { name: 'Linkedin', icon: <Linkedin className="h-5 w-5" />, href: '#' },
      { name: 'Youtube', icon: <Youtube className="h-5 w-5" />, href: '#' },
    ]
  },
  features: {
    title: 'Features',
    links: [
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
    ]
  },
  product: {
    title: 'Product',
    links: [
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
    ]
  },
  resources: {
    title: 'Resources',
    links: [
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
    ]
  },
  integrations: {
    title: 'Integrations',
    links: [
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
    ]
  },
  compare: {
    title: 'Compare',
    links: [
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
    ]
  }
};

const bottomBar = {
    phone: '+1-555-123-4567',
    language: 'English',
    ratings: [
        { name: 'Capterra', rating: '4.7 / 5', stars: 5 },
        { name: 'G2', rating: '4.5 / 5', stars: 5 },
        { name: 'GetApp', rating: '4.7 / 5', stars: 5 },
    ],
    legal: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Security', href: '#' },
    ],
    appStores: [
        { name: 'App Store', image: '/app-store-badge.svg', href: '#' },
        { name: 'Google Play', image: '/google-play-badge.svg', href: '#' },
    ]
}

const StarRating = ({ rating, totalStars = 5 } : { rating: number, totalStars?: number}) => {
  return (
    <div className="flex">
      {[...Array(totalStars)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
      ))}
    </div>
  )
}

export function LandingFooter() {
  const { webwork, ...linkSections } = footerSections;

  return (
    <footer className="bg-white border-t text-sm">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 space-y-4">
              <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                      <Shield className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-headline text-xl font-semibold">SentinelWatch</span>
              </Link>
              <p className="text-muted-foreground">{webwork.description}</p>
              <div className="flex items-center gap-3">
                {webwork.socials.map((social) => (
                    <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {social.icon}
                    </Link>
                ))}
            </div>
          </div>
          
          {Object.values(linkSections).map((section) => (
            <div key={section.title} className="col-span-1">
              <h4 className="font-headline font-semibold mb-4 text-gray-900">{section.title}</h4>
              <ul className="space-y-3">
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
        
        <Separator className="my-10" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>{bottomBar.phone}</span>
            </div>
            <Button variant="ghost" className="p-0 h-auto justify-start sm:justify-center">
              <Globe className="h-5 w-5 mr-2" />
              <span>{bottomBar.language}</span>
            </Button>
          </div>
          
          <div className="flex flex-wrap items-center justify-start lg:justify-center gap-4">
            {bottomBar.ratings.map(rating => (
                <div key={rating.name} className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">{rating.name}</span>
                    <div className="flex flex-col items-center">
                        <StarRating rating={Math.round(parseFloat(rating.rating))} />
                        <span className="text-xs text-muted-foreground">{rating.rating}</span>
                    </div>
                </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-4">
                {bottomBar.legal.map(link => (
                    <Link key={link.name} href={link.href} className="text-muted-foreground hover:text-primary">
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <Link href="#">
                    <Image src="https://www.webwork-tracker.com/images/footer/badge-apple-store.svg" alt="App Store" width={120} height={40} />
                </Link>
                 <Link href="#">
                    <Image src="https://www.webwork-tracker.com/images/footer/badge-google-play.svg" alt="Google Play" width={135} height={40} />
                </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
