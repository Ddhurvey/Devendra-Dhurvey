'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import Link from 'next/link'
import { Calendar, User, Tag, ArrowRight, Loader2 } from 'lucide-react'
import { getBlogPosts } from '@/lib/firebase/admin'

interface BlogPost {
  id?: string
  title: string
  excerpt: string
  image?: string
  author: string
  date: string
  category: string
  readTime: string
  published?: boolean
}

export default function BlogPage() {
  const defaultBlogPosts: BlogPost[] = [
    {
      title: 'From Idea to Website: My Portfolio Build',
      excerpt: 'A step-by-step journey of how I built this portfolio with Next.js, TypeScript, and Firebase - from initial design to deployment.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      author: 'Devendra Dhurvey',
      date: '2025-10-28',
      category: 'Web Development',
      readTime: '5 min read',
      published: true
    },
    {
      title: 'Automating Tasks with Python',
      excerpt: 'A beginner-friendly guide showing a small Python script I wrote to automate file organization and repetitive tasks.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
      author: 'Devendra Dhurvey',
      date: '2024-09-15',
      category: 'Python',
      readTime: '7 min read',
      published: true
    },
    {
      title: 'My Journey from Robots to Code',
      excerpt: 'My journey in technology started with robots - not code. In 2019, at IIT Indore Fluxus Tech Fest, our team won Best Design award...',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      author: 'Devendra Dhurvey',
      date: '2020-04-28',
      category: 'Robotics',
      readTime: '6 min read',
      published: true
    },
    {
      title: 'Building a Simple Robot Soccer Bot',
      excerpt: 'I explain how we designed the Robot Soccer bot for Fluxus (IIT Indore): chassis, motor control, sensors, and autonomous navigation.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
      author: 'Devendra Dhurvey',
      date: '2019-11-07',
      category: 'Robotics',
      readTime: '8 min read',
      published: true
    },
  ]

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(defaultBlogPosts)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getBlogPosts()
        // Only show published posts
        const published = data.filter((post: any) => post.published !== false)
        // Use Firestore data if available, otherwise keep default
        if (published && published.length > 0) {
          setBlogPosts(published as BlogPost[])
        }
      } catch (error) {
        console.error('Error loading blog posts:', error)
        // Keep default blog posts on error
      } finally {
        setIsLoading(false)
      }
    }
    loadPosts()
  }, [])

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Profile Card */}
            <div className="lg:col-span-1">
              <ProfileCard />
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
                <p className="text-muted-foreground text-lg">
              Insights, tutorials, and thoughts on web development, technology, and innovation
            </p>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-3 text-muted-foreground">Loading blog posts...</span>
            </div>
          ) : (
            /* Blog Grid */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
              <article
                key={post.id || index}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {/* Read Time */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
