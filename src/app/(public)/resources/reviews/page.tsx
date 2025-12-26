
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

const reviewsData = [
  {
    platform: "Capterra",
    logoColor: "bg-orange-500",
    rating: 5,
    title: "The best employee monitoring software",
    review: "This is a great tool for tracking our remote employees' work hours. The customer support is excellent, and the software is very user-friendly. We've seen a significant increase in productivity since we started using it.",
    author: "John D.",
    role: "Project Manager, TechCorp"
  },
  {
    platform: "G2",
    logoColor: "bg-red-500",
    rating: 5,
    title: "A must-have for remote teams",
    review: "SentinelWatch has been a game-changer for our company. It's easy to use and provides all the features we need to manage our remote team effectively. The screenshot and activity tracking features are particularly useful.",
    author: "Sarah L.",
    role: "CEO, Innovate Ltd."
  },
  {
    platform: "GetApp",
    logoColor: "bg-green-500",
    rating: 4,
    title: "Excellent tool for productivity",
    review: "We've been using SentinelWatch for over a year now, and it has greatly improved our team's productivity. The reports are detailed and provide valuable insights into our workflow. Highly recommended.",
    author: "Michael B.",
    role: "Operations Director, Solutions Inc."
  },
  {
    platform: "Capterra",
    logoColor: "bg-orange-500",
    rating: 5,
    title: "Simple, effective, and reliable",
    review: "The software is very intuitive. We were able to set it up and start tracking time within minutes. The customer support team is also very responsive and helpful.",
    author: "Emily R.",
    role: "HR Manager, Creative Minds"
  },
    {
    platform: "G2",
    logoColor: "bg-red-500",
    rating: 5,
    title: "Great value for the price",
    review: "We compared several time tracking tools, and SentinelWatch offered the best features for the price. It's a comprehensive solution that has everything we need to manage our team's time and productivity.",
    author: "David C.",
    role: "Founder, StartupHub"
  },
  {
    platform: "GetApp",
    logoColor: "bg-green-500",
    rating: 5,
    title: "Fantastic for project management",
    review: "The task management and project tracking features are excellent. We can easily see how much time is spent on each task, which helps us to better estimate project timelines and budgets.",
    author: "Jessica P.",
    role: "COO, BuildIt"
  }
];

const trustLogos = [
    { name: 'Capterra', rating: 4.8, reviews: '1.2k+ reviews' },
    { name: 'G2', rating: 4.7, reviews: '980+ reviews' },
    { name: 'GetApp', rating: 4.8, reviews: '1.1k+ reviews' },
];

const StarRating = ({ rating, totalStars = 5 }: { rating: number, totalStars?: number }) => {
    return (
        <div className="flex items-center gap-0.5">
            {[...Array(totalStars)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
            ))}
        </div>
    )
}

export default function ReviewsPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Customer Reviews
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            See what our customers are saying about SentinelWatch. We're proud to be trusted by thousands of businesses worldwide.
          </p>
        </div>
      </section>

      {/* Trust Logos */}
        <section className="py-16">
            <div className="container mx-auto px-4">
                <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8">Rated "Excellent" by thousands of businesses on</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {trustLogos.map(logo => (
                        <div key={logo.name} className="flex flex-col items-center">
                            <div className="text-2xl font-bold">{logo.name}</div>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="font-bold text-lg">{logo.rating}</span>
                                <StarRating rating={Math.round(logo.rating)} />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{logo.reviews}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviewsData.map((review, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${review.logoColor}`}>
                        {review.platform.charAt(0)}
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <CardTitle className="pt-4 text-xl">{review.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">"{review.review}"</p>
                </CardContent>
                <CardFooter>
                    <div>
                        <p className="font-semibold">{review.author}</p>
                        <p className="text-sm text-muted-foreground">{review.role}</p>
                    </div>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12">
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#" isActive>2</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationNext href="#" />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
          </div>
        </div>
      </section>

       {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Join Thousands of Satisfied Customers
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Discover how SentinelWatch can help your team improve productivity and streamline workflows. Get started with a free trial today.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
