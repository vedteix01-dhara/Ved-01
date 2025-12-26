
'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { blogPosts } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Twitter, Facebook, Linkedin } from 'lucide-react';


const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 1200 1227" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}><path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L114.044 63.8867H302.978L604.469 510.952L651.937 578.846L1098.06 1168.31H909.122L569.165 687.854V687.828Z" fill="currentColor"></path></svg>
);

const socials = [
    { name: 'Facebook', icon: <Facebook className="h-5 w-5" /> },
    { name: 'Twitter', icon: <Twitter className="h-5 w-5" /> },
    { name: 'LinkedIn', icon: <Linkedin className="h-5 w-5" /> },
]

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }
  
  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
             <Breadcrumb className="mb-8">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/resources/blog">Blog</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{post.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <article>
                <header className="mb-8">
                    <Badge variant="secondary" className="mb-4">{post.category}</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{post.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={post.author.avatar} />
                                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{post.author.name}</span>
                        </div>
                        <span>•</span>
                        <span>{post.date}</span>
                    </div>
                </header>

                <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8">
                    <Image src={post.image} alt={post.title} fill className="object-cover" />
                </div>

                <div className="prose dark:prose-invert max-w-none text-lg" dangerouslySetInnerHTML={{ __html: post.content }} />
            
                <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border rounded-lg">
                    <p className="font-semibold">Share this article:</p>
                     <div className="flex items-center gap-2">
                        {socials.map(social => (
                            <Link key={social.name} href="#" className="h-10 w-10 flex items-center justify-center rounded-md border bg-background hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                                {social.name === 'Twitter' ? <XIcon className="h-4 w-4" /> : social.icon}
                            </Link>
                        ))}
                    </div>
                </div>
            </article>

            <section className="mt-20">
                <h2 className="text-3xl font-bold font-headline mb-8">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {relatedPosts.map(related => (
                        <Card key={related.slug} className="overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                             <CardHeader className="p-0">
                                <div className="relative h-40 w-full">
                                    <Image src={related.image} alt={related.title} fill className="object-cover" />
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <Badge variant="outline" className="mb-2">{related.category}</Badge>
                                <h3 className="font-bold font-headline mb-2">{related.title}</h3>
                                <Link href={`/resources/blog/${related.slug}`} className="text-sm text-primary font-semibold flex items-center">
                                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    </div>
  )
}
