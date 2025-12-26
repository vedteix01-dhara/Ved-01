
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Mail, Phone, Shield } from 'lucide-react';
import Link from 'next/link';

const brandColors = [
    { name: 'Primary', hex: '#1A237E', hsl: '235 60% 31%' },
    { name: 'Background', hex: '#F5F5F5', hsl: '0 0% 96%' },
    { name: 'Accent', hex: '#4CAF50', hsl: '122 39% 55%' },
    { name: 'Foreground', hex: '#0a0a0a', hsl: '222.2 84% 4.9%' },
    { name: 'Secondary', hex: '#f0f0f0', hsl: '240 5% 93%' },
    { name: 'Destructive', hex: '#dc2626', hsl: '0 84.2% 60.2%' },
];

const fontInfo = [
    { name: 'Poppins', usage: 'Headings & Titles', weight: 'Bold, Semibold, Medium' },
    { name: 'Inter', usage: 'Body Text & UI', weight: 'Regular, Medium, Semibold' },
]

export default function PressKitPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Press Kit
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Welcome to the SentinelWatch press kit. Here you will find brand assets and information about our company. For any media inquiries, please contact us.
          </p>
          <div className="mt-8">
            <Button size="lg">
                <Download className="mr-2 h-5 w-5" />
                Download Full Press Kit (.zip)
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
       <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">About SentinelWatch</h2>
              <p className="text-lg text-muted-foreground">
                  SentinelWatch is a comprehensive workforce analytics and productivity platform designed to help businesses of all sizes understand how work gets done. We provide powerful, user-friendly tools for time tracking, activity monitoring, project management, and payroll. Our mission is to foster transparency, accountability, and efficiency in the modern workplace, enabling teams to thrive whether they are in-office, remote, or hybrid.
              </p>
          </div>
      </section>

      {/* Brand Assets Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Brand Assets</h2>
                <p className="text-lg text-muted-foreground mt-2">Download our official brand assets. Please follow our brand guidelines when using them.</p>
            </div>
            
            <div className="space-y-12">
                {/* Logo Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Logo</CardTitle>
                        <CardDescription>Our official company logo. Available in various formats.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                        <div className="bg-white p-8 rounded-lg flex justify-center border">
                           <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <Shield className="h-10 w-10" />
                            </div>
                        </div>
                        <div className="bg-primary p-8 rounded-lg flex justify-center border">
                             <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary-foreground text-primary">
                                <Shield className="h-10 w-10" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Button variant="outline" className="justify-start"><Download className="mr-2 h-4 w-4" /> Download Logo (SVG)</Button>
                            <Button variant="outline" className="justify-start"><Download className="mr-2 h-4 w-4" /> Download Logo (PNG)</Button>
                            <Button variant="outline" className="justify-start"><Download className="mr-2 h-4 w-4" /> Download Logo Pack (.zip)</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Color Palette Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Color Palette</CardTitle>
                        <CardDescription>Our official brand colors.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {brandColors.map(color => (
                            <div key={color.name}>
                                <div className="h-24 w-full rounded-lg" style={{ backgroundColor: color.hex }}></div>
                                <h4 className="font-semibold mt-2">{color.name}</h4>
                                <p className="text-sm text-muted-foreground">{color.hex}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Typography Section */}
                 <Card>
                    <CardHeader>
                        <CardTitle>Typography</CardTitle>
                        <CardDescription>Our official brand fonts.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fontInfo.map(font => (
                            <div key={font.name}>
                                <h3 className={`font-headline text-5xl font-bold ${font.name === 'Poppins' ? 'font-headline' : 'font-body'}`}>{font.name}</h3>
                                <p className="text-muted-foreground mt-2">{font.usage}</p>
                                <p className="text-sm font-medium">{font.weight}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

            </div>
        </div>
      </section>

      {/* Press Contact Section */}
       <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Press & Media Inquiries</CardTitle>
                    <CardDescription>For all media inquiries, please contact our public relations team.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row justify-center items-center gap-8">
                     <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <a href="mailto:press@sentinelwatch.com" className="font-medium hover:underline">press@sentinelwatch.com</a>
                    </div>
                     <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">+1 (401) 388-4316</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </section>
    </div>
  );
}

