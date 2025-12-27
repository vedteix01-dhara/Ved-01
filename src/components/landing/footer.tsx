
'use client';

import Link from 'next/link';
import { Shield, Twitter, Facebook, Linkedin, Globe, Phone, Youtube, Star, Instagram } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const footerSections = {
  webwork: {
    description: "An intelligent workforce monitoring and productivity management solution.",
  },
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
      { name: 'See All →', href: '/features' },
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
      { name: 'See All →', href: '/integrations' },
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
      { name: 'See All →', href: '/compare' },
    ]
  }
};

const bottomBar = {
    phone: '+1 401 388 4316',
    language: 'English',
    ratings: {
        text: "4.8",
        stars: 5,
        reviews: "(1258)",
        logos: [
            { name: "Capterra", icon: "G" },
            { name: "G2", icon: "T" },
            { name: "GetApp", icon: "A" }
        ]
    },
    socials: [
      { name: 'Linkedin', icon: <Linkedin className="h-5 w-5" />, href: '#' },
      { name: 'Youtube', icon: <Youtube className="h-5 w-5" />, href: '#' },
      { name: 'Facebook', icon: <Facebook className="h-5 w-5" />, href: '#' },
      { name: 'Instagram', icon: <Instagram className="h-5 w-5" />, href: '#' },
      { name: 'Twitter', icon: <Twitter className="h-5 w-5" />, href: '#' },
    ],
    certifications: [
        { name: "GDPR", image: "/gdpr.svg" },
        { name: "CCPA", image: "/ccpa.svg" },
        { name: "HIPAA", image: "/hipaa.svg" }
    ],
    copyright: "© 2025 SentinelWatch, Inc.",
    legal: [
        { name: 'Privacy Policy', href: '/privacy-policy' },
        { name: 'Terms of Service', href: '/terms-of-service' },
        { name: 'Security', href: '/security' },
    ],
    appStores: [
        { name: 'Google Play', image: 'https://www.webwork-tracker.com/images/footer/badge-google-play.svg', href: '#' },
        { name: 'App Store', image: 'https://www.webwork-tracker.com/images/footer/badge-apple-store.svg', href: '#' },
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

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L114.044 63.8867H302.978L604.469 510.952L651.937 578.846L1098.06 1168.31H909.122L569.165 687.854V687.828Z" fill="currentColor"></path></svg>
);


export function LandingFooter() {
  const { webwork, ...linkSections } = footerSections;

  return (
    <footer className="bg-white border-t text-sm">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
          
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 space-y-4">
              <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                      <Shield className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-headline text-xl font-semibold">SentinelWatch</span>
              </Link>
              <p className="text-muted-foreground">{webwork.description}</p>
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

        <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-muted-foreground">
                <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-4">
                    <div className="flex items-center gap-2">
                      <Image src="https://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg" alt="US Flag" width={20} height={15} />
                      <span>{bottomBar.phone}</span>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto justify-start sm:justify-center text-muted-foreground hover:text-muted-foreground">
                      <Globe className="h-5 w-5 mr-2" />
                      <span>{bottomBar.language}</span>
                    </Button>
                    <div className="flex items-center gap-2">
                        <span>{bottomBar.ratings.text}</span>
                        <StarRating rating={Math.round(parseFloat(bottomBar.ratings.text))} />
                        <span>{bottomBar.ratings.reviews}</span>
                        {/* Placeholder for rating logos */}
                        <div className="flex items-center gap-1">
                            <div className="h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center text-xs font-bold">G</div>
                            <div className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold">T</div>
                            <div className="h-5 w-5 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">A</div>
                        </div>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    {bottomBar.socials.map((social) => (
                        <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors h-9 w-9 flex items-center justify-center rounded-md border hover:bg-muted">
                           {social.name === 'Twitter' ? <XIcon className="h-4 w-4" /> : social.icon}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                 <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex items-center gap-3">
                         {/* Placeholder for certification logos */}
                         <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[8px] font-bold">GDPR</div>
                         <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-black text-[8px] font-bold">CCPA</div>
                         <div className="h-8 w-8 rounded-full bg-blue-300 flex items-center justify-center text-black text-[8px] font-bold">HIPAA</div>
                    </div>
                    <span className="text-muted-foreground">{bottomBar.copyright}</span>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        {bottomBar.legal.map(link => (
                            <Link key={link.name} href={link.href} className="hover:text-primary">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <Link href="#">
                        <Image src={bottomBar.appStores[0].image} alt="Google Play" width={120} height={40} />
                    </Link>
                     <Link href="#">
                        <Image src={bottomBar.appStores[1].image} alt="App Store" width={120} height={40} />
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}

    