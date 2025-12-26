
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { blogPosts, blogCategories } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeTab === 'all' || post.category.toLowerCase().replace(' ', '-') === activeTab;
    return matchesSearch && matchesCategory;
  });
  
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;

  return (
    <div className="bg-muted/30">
      <section className="py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold font-headline mb-4">Our Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest news, articles, and updates from the
            SentinelWatch team.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <div className="relative flex-1 w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search blog..."
                className="pl-10 h-11"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full md:w-auto"
            >
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 w-full md:w-auto">
                <TabsTrigger value="all">All</TabsTrigger>
                {blogCategories.map((cat) => (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                  >
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          
           {featuredPost && (
             <Card className="mb-12 grid md:grid-cols-2 overflow-hidden shadow-lg">
                <div className="relative h-64 md:h-auto">
                    <Image src={featuredPost.image} alt={featuredPost.title} fill className="object-cover" />
                </div>
                <div className="p-8 flex flex-col justify-center">
                    <Badge variant="secondary" className="w-fit mb-4">{featuredPost.category}</Badge>
                    <h2 className="text-3xl font-bold font-headline mb-4">{featuredPost.title}</h2>
                    <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm">
                        <Avatar>
                            <AvatarImage src={featuredPost.author.avatar} alt={featuredPost.author.name} />
                            <AvatarFallback>{featuredPost.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{featuredPost.author.name}</p>
                            <p className="text-muted-foreground">{featuredPost.date}</p>
                        </div>
                    </div>
                    <Button asChild variant="link" className="p-0 h-auto justify-start mt-6">
                        <Link href={`/resources/blog/${featuredPost.slug}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
             </Card>
           )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(featuredPost ? filteredPosts.slice(1) : filteredPosts).map((post) => (
              <Card key={post.slug} className="flex flex-col overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                        <Image src={post.image} alt={post.title} fill className="object-cover" />
                    </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <Badge variant="outline" className="w-fit mb-2">{post.category}</Badge>
                  <h3 className="text-xl font-bold font-headline mb-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm flex-grow">{post.excerpt}</p>
                   <div className="flex items-center gap-3 text-sm mt-4 pt-4 border-t">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={post.author.avatar} alt={post.author.name} />
                            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-xs">{post.author.name}</p>
                            <p className="text-muted-foreground text-xs">{post.date}</p>
                        </div>
                    </div>
                     <Button asChild variant="link" className="p-0 h-auto justify-start mt-4">
                        <Link href={`/resources/blog/${post.slug}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardContent>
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
    </div>
  );
}
