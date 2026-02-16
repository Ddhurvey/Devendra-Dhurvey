'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getProjects, addProject, updateProject, deleteProject, uploadImage } from '@/lib/firebase/admin'
import { Plus, Edit2, Trash2, X, Loader2, ExternalLink, Github, Upload, Link as LinkIcon } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface Project {
  id?: string
  title: string
  description: string
  image?: string
  category: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  startDate: string
  endDate?: string
}

export function ProjectsManager() {
  const defaultProjects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'Modern, animated portfolio with admin dashboard built using Next.js and TypeScript.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      category: 'Web',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      liveUrl: 'https://portfolio-demo.vercel.app',
      githubUrl: 'https://github.com/yourusername/portfolio',
      featured: true,
      startDate: '2025-01',
      endDate: '2025-12'
    },
    {
      title: 'Robot Soccer',
      description: 'Award-winning robot soccer project that won Best Design at IIT Indore Fluxus 2019.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      category: 'Robotics',
      techStack: ['Arduino', 'C++', 'Electronics'],
      githubUrl: 'https://github.com/yourusername/robot-soccer',
      featured: false,
      startDate: '2019-01',
      endDate: '2019-06'
    },
    {
      title: 'Python Automation Tool',
      description: 'Automation tool for repetitive tasks built with Python and modern libraries.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
      category: 'Python',
      techStack: ['Python', 'Selenium', 'BeautifulSoup'],
      githubUrl: 'https://github.com/yourusername/python-automation',
      featured: false,
      startDate: '2024-06',
      endDate: '2024-12'
    },
    {
      title: 'Kitchen Management App',
      description: 'Navgurukul Kitchen Management application for daily operations and order management.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
      category: 'Web',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
      liveUrl: 'https://kitchen-app.vercel.app',
      githubUrl: 'https://github.com/yourusername/kitchen-app',
      featured: false,
      startDate: '2024-01',
      endDate: '2024-06'
    },
    {
      title: 'Recipe Hackathon Project',
      description: 'Kitchen recipe management system built during hackathon with modern features.',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800',
      category: 'Web',
      techStack: ['Next.js', 'Firebase', 'Tailwind CSS'],
      liveUrl: 'https://recipe-app.vercel.app',
      githubUrl: 'https://github.com/yourusername/recipe-app',
      featured: false,
      startDate: '2023-09',
      endDate: '2023-12'
    },
    {
      title: 'Pet Adoption Page',
      description: 'Responsive pet adoption platform to help animals find loving homes.',
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800',
      category: 'Web',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://pet-adoption.vercel.app',
      githubUrl: 'https://github.com/yourusername/pet-adoption',
      featured: false,
      startDate: '2023-01',
      endDate: '2023-05'
    },
  ]

  const [projects, setProjects] = useState<Project[]>([])
  const [displayProjects, setDisplayProjects] = useState<Project[]>(defaultProjects)
  const [showingDemo, setShowingDemo] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url'>('upload')
  const { toast } = useToast()
  
  const [formData, setFormData] = useState<Project>({
    title: '',
    description: '',
    image: '',
    category: '',
    techStack: [''],
    liveUrl: '',
    githubUrl: '',
    featured: false,
    startDate: '',
    endDate: ''
  })

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      const data = await getProjects()
      if (data && data.length > 0) {
        setProjects(data as Project[])
        setDisplayProjects(data as Project[])
        setShowingDemo(false)
        toast({
          title: "✅ Firebase Data Loaded",
          description: `${data.length} projects from database`,
        })
      } else {
        // Use default data if Firebase is empty
        setDisplayProjects(defaultProjects)
        setShowingDemo(true)
        toast({
          title: "✅ Projects Loaded",
          description: `Showing ${defaultProjects.length} projects from your portfolio`,
        })
      }
    } catch (error) {
      // Use default data on error
      setDisplayProjects(defaultProjects)
      setShowingDemo(true)
      toast({
        title: "📋 Using Default Data",
        description: `Firebase unavailable. Showing ${defaultProjects.length} sample projects`,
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

  const handleAddTech = () => {
    setFormData({...formData, techStack: [...formData.techStack, '']})
  }

  const handleRemoveTech = (index: number) => {
    const newTechStack = formData.techStack.filter((_, i) => i !== index)
    setFormData({...formData, techStack: newTechStack})
  }

  const handleTechChange = (index: number, value: string) => {
    const newTechStack = [...formData.techStack]
    newTechStack[index] = value
    setFormData({...formData, techStack: newTechStack})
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
        imageUrl = await uploadImage(imageFile, 'project-images')
      }

      const dataToSave = { 
        ...formData, 
        image: imageUrl,
        techStack: formData.techStack.filter(tech => tech.trim() !== '')
      }

      if (editingId) {
        await updateProject(editingId, dataToSave)
        toast({
          title: "✅ Updated",
          description: `${formData.title} updated successfully`,
        })
      } else {
        await addProject(dataToSave)
        toast({
          title: "✅ Added",
          description: `${formData.title} added successfully`,
        })
      }

      await loadProjects()
      setIsDialogOpen(false)
      resetForm()
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to save project",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (project: Project) => {
    setFormData(project)
    setEditingId(project.id || null)
    setImagePreview(project.image || '')
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await deleteProject(id)
      await loadProjects()
      toast({
        title: "✅ Deleted",
        description: "Project deleted successfully",
      })
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Failed to delete project",
        variant: "destructive"
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: '',
      category: '',
      techStack: [''],
      liveUrl: '',
      githubUrl: '',
      featured: false,
      startDate: '',
      endDate: ''
    })
    setEditingId(null)
    setImageFile(null)
    setImagePreview('')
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
            <CardTitle>Projects Management</CardTitle>
            <CardDescription>Manage your portfolio projects with images and details</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Edit' : 'Add'} Project</DialogTitle>
                <DialogDescription>Fill in the project details below</DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Project Title *</Label>
                    <Input
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="e.g., E-commerce Platform"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Input
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      placeholder="e.g., Web, Mobile, Robotics"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input
                      required
                      type="month"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                      placeholder="Leave empty if ongoing"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Live URL</Label>
                    <Input
                      type="url"
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({...formData, liveUrl: e.target.value})}
                      placeholder="https://example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>GitHub URL</Label>
                    <Input
                      type="url"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
                      placeholder="https://github.com/username/repo"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Project Image</Label>
                  <Tabs value={uploadMethod} onValueChange={(val) => setUploadMethod(val as 'upload' | 'url')} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-2">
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
                      <div className="flex items-start gap-4">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="flex-1"
                        />
                        {imagePreview && uploadMethod === 'upload' && (
                          <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded border" />
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="url">
                      <div className="space-y-2">
                        <Input
                          type="url"
                          placeholder="https://example.com/image.png"
                          value={formData.image || ''}
                          onChange={(e) => {
                            setFormData({...formData, image: e.target.value})
                            setImagePreview(e.target.value)
                          }}
                        />
                        {formData.image && (
                          <img 
                            src={formData.image} 
                            alt="Preview" 
                            className="w-24 h-24 object-cover rounded border mx-auto" 
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><text x=\"50%\" y=\"50%\" text-anchor=\"middle\" dy=\".3em\" fill=\"%23999\">Invalid</text></svg>'
                            }}
                          />
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Brief description of the project"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Tech Stack</Label>
                    <Button type="button" size="sm" variant="outline" onClick={handleAddTech}>
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.techStack.map((tech, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={tech}
                          onChange={(e) => handleTechChange(index, e.target.value)}
                          placeholder="e.g., React"
                          className="flex-1"
                        />
                        {formData.techStack.length > 1 && (
                          <Button 
                            type="button" 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleRemoveTech(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="featured" className="cursor-pointer">Mark as Featured Project</Label>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" disabled={isSubmitting} className="flex-1">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Save Project'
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
        {displayProjects.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No projects yet. Click "Add Project" to get started.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {displayProjects.map((project, index) => (
              <div key={project.id || index} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                {project.image && (
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                      <p className="text-sm text-primary">{project.category}</p>
                      {project.featured && (
                        <span className="inline-block mt-1 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded">
                          Featured
                        </span>
                      )}
                      {showingDemo && (
                        <span className="inline-block mt-1 ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded">
                          Demo Data
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  
                  {project.techStack && project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="px-2 py-1 text-xs bg-accent rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-sm">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        Live
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                        <Github className="w-3 h-3" />
                        Code
                      </a>
                    )}
                  </div>

                  {!showingDemo && (
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(project)} className="flex-1">
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(project.id!)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
