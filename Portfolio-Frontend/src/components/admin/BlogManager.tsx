'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getBlogPosts, addBlogPost, updateBlogPost, deleteBlogPost, uploadImage } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, Loader2, Eye, EyeOff, Upload, LinkIcon } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'

interface BlogPost {
  id?: string
  title: string
  excerpt: string
  content: string
  image?: string
  author: string
  date: string
  category: string
  readTime: string
  published: boolean
}

const defaultBlogPosts: BlogPost[] = [
  {
    title: 'From Idea to Website: My Portfolio Build',
    excerpt: 'A step-by-step journey of how I built this portfolio with Next.js, TypeScript, and Firebase - from initial design to deployment.',
    content: 'Building a modern portfolio website requires careful planning and the right technology stack. I chose Next.js for its performance, TypeScript for type safety, and Firebase for backend services. The journey from initial design to deployment taught me valuable lessons about web development, user experience, and performance optimization.',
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
    content: 'Python\'s versatility makes it perfect for automation. I created a script to organize files by type, rename batches of files, and automate repetitive tasks. This guide walks through the process, from understanding the problem to implementing the solution with practical examples.',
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
    content: 'My technology journey began with robotics, not programming. At IIT Indore\'s Fluxus 2019, our robot soccer team won the Best Design Award. That experience sparked my passion for technology. Later, I discovered web development at Navgurukul and realized that coding and robotics share the same problem-solving mindset - just different tools to bring ideas to life.',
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
    content: 'Designing a robot soccer bot involves mechanical design, electronics, and programming. Our IIT Indore Fluxus 2019 robot featured a custom chassis, DC motor control, infrared sensors for ball detection, and autonomous navigation algorithms. This post breaks down each component and explains how they work together to create a competitive robot.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    author: 'Devendra Dhurvey',
    date: '2019-11-07',
    category: 'Robotics',
    readTime: '8 min read',
    published: true
  },
]

export function BlogManager() {
  const { toast } = useToast()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [displayPosts, setDisplayPosts] = useState<BlogPost[]>(defaultBlogPosts)
  const [showingDemo, setShowingDemo] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url'>('upload')
  
  const [formData, setFormData] = useState<BlogPost>({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    author: '',
    date: '',
    category: '',
    readTime: '',
    published: false
  })

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      const data = await getBlogPosts()
      if (data && data.length > 0) {
        setPosts(data as BlogPost[])
        setDisplayPosts(data as BlogPost[])
        setShowingDemo(false)
        toast({
          title: "✅ Blog Posts Loaded",
          description: `Showing ${data.length} blog posts from your portfolio`,
        })
      } else {
        // No Firebase data, use defaults
        setPosts([])
        setDisplayPosts(defaultBlogPosts)
        setShowingDemo(true)
        toast({
          title: "✅ Blog Posts Loaded",
          description: `Showing ${defaultBlogPosts.length} blog posts from your portfolio`,
        })
      }
    } catch (error) {
      // Firebase error, use defaults
      setPosts([])
      setDisplayPosts(defaultBlogPosts)
      setShowingDemo(true)
      toast({
        title: "✅ Blog Posts Loaded",
        description: `Showing ${defaultBlogPosts.length} blog posts from your portfolio`,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let imageUrl = formData.image

      if (imageFile && uploadMethod === 'upload') {
        toast({
          title: "⏳ Uploading image...",
          description: "Please wait",
        })
        imageUrl = await uploadImage(imageFile, 'blog-images')
      }

      const dataToSave = { 
        ...formData, 
        image: imageUrl,
        date: formData.date || new Date().toISOString().split('T')[0]
      }

      if (editingId) {
        await updateBlogPost(editingId, dataToSave)
        toast({
          title: "✅ Updated",
          description: `${formData.title} updated successfully`,
        })
      } else {
        await addBlogPost(dataToSave)
        toast({
          title: "✅ Added",
          description: `${formData.title} added successfully`,
        })
      }

      await loadPosts()
      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to save blog post",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (post: BlogPost) => {
    setFormData(post)
    setEditingId(post.id || null)
    setImagePreview(post.image || '')
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      await deleteBlogPost(id)
      await loadPosts()
      toast({
        title: "✅ Deleted",
        description: "Blog post deleted successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete blog post",
        variant: "destructive"
      })
    }
  }

  const togglePublish = async (post: BlogPost) => {
    try {
      await updateBlogPost(post.id!, { ...post, published: !post.published })
      await loadPosts()
      toast({
        title: "✅ Updated",
        description: `Post ${!post.published ? 'published' : 'unpublished'} successfully`,
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to update publish status",
        variant: "destructive"
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      image: '',
      author: '',
      date: '',
      category: '',
      readTime: '',
      published: false
    })
    setEditingId(null)
    setImageFile(null)
    setImagePreview('')
    setUploadMethod('upload')
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Blog Posts Management</CardTitle>
            <CardDescription>Create and manage your blog content</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Edit' : 'Create'} Blog Post</DialogTitle>
                <DialogDescription>Fill in the blog post details below</DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Post Title *</Label>
                  <Input
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Enter post title"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Excerpt *</Label>
                  <Textarea
                    required
                    value={formData.excerpt}
                    onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                    placeholder="Brief summary of the post"
                    rows={2}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Author *</Label>
                    <Input
                      required
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                      placeholder="Author name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      required
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Input
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      placeholder="e.g., Technology"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Read Time *</Label>
                  <Input
                    required
                    value={formData.readTime}
                    onChange={(e) => setFormData({...formData, readTime: e.target.value})}
                    placeholder="e.g., 5 min read"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Featured Image</Label>
                  <Tabs value={uploadMethod} onValueChange={(val) => setUploadMethod(val as 'upload' | 'url')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="upload">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload File
                      </TabsTrigger>
                      <TabsTrigger value="url">
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Image URL
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="upload">
                      <div className="space-y-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                        />
                        {imagePreview && uploadMethod === 'upload' && (
                          <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded border" />
                        )}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="url">
                      <div className="space-y-2">
                        <Input
                          type="url"
                          placeholder="https://example.com/image.jpg"
                          value={formData.image || ''}
                          onChange={(e) => {
                            setFormData({...formData, image: e.target.value})
                            setImagePreview(e.target.value)
                          }}
                        />
                        {formData.image && (
                          <div className="relative">
                            <img 
                              src={formData.image} 
                              alt="Preview" 
                              className="w-full h-48 object-cover rounded border"
                              onError={(e) => {
                                e.currentTarget.src = '/api/placeholder/400/300'
                                e.currentTarget.alt = 'Invalid image URL'
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="space-y-2">
                  <Label>Post Content *</Label>
                  <Textarea
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Write your blog post content here..."
                    rows={12}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Tip: You can use Markdown formatting for better text styling
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="published"
                    checked={formData.published}
                    onChange={(e) => setFormData({...formData, published: e.target.checked})}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="published" className="cursor-pointer">Publish immediately</Label>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" disabled={isSubmitting} className="flex-1">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      editingId ? 'Update Post' : 'Create Post'
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {displayPosts.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No blog posts yet. Click "New Post" to start writing.
          </p>
        ) : (
          <div className="space-y-4">
            {displayPosts.map((post, index) => (
              <div key={post.id || index} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row">
                  {post.image && (
                    <img src={post.image} alt={post.title} className="w-full md:w-48 h-48 object-cover" />
                  )}
                  <div className="flex-1 p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{post.title}</h3>
                          {post.published ? (
                            <span className="inline-block px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded">
                              Published
                            </span>
                          ) : (
                            <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded">
                              Draft
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {post.category} • {post.readTime} • {post.date}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-sm">{post.excerpt}</p>
                    
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      {post.id && (
                        <>
                          <Button 
                            size="sm" 
                            variant={post.published ? 'secondary' : 'default'}
                            onClick={() => togglePublish(post)}
                          >
                            {post.published ? (
                              <>
                                <EyeOff className="w-4 h-4 mr-1" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4 mr-1" />
                                Publish
                              </>
                            )}
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(post.id!)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
