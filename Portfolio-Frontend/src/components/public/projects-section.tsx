'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { getProjects } from '@/lib/firebase/admin'

const categories = ['All', 'Web', 'Python', 'Robotics']

interface Project {
  id?: string
  title: string
  description: string
  image: string
  category: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
}

export function ProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const defaultProjects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'Modern, animated portfolio with admin dashboard built using Next.js and TypeScript.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      category: 'Web',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      liveUrl: 'https://portfolio-demo.vercel.app',
      githubUrl: 'https://github.com/yourusername/portfolio',
    },
    {
      title: 'Robot Soccer',
      description: 'Award-winning robot soccer project that won Best Design at IIT Indore Fluxus 2019.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      category: 'Robotics',
      techStack: ['Arduino', 'C++', 'Electronics'],
      githubUrl: 'https://github.com/yourusername/robot-soccer',
    },
    {
      title: 'Python Automation Tool',
      description: 'Automation tool for repetitive tasks built with Python and modern libraries.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
      category: 'Python',
      techStack: ['Python', 'Selenium', 'BeautifulSoup'],
      githubUrl: 'https://github.com/yourusername/python-automation',
    },
    {
      title: 'Kitchen Management App',
      description: 'Navgurukul Kitchen Management application for daily operations and order management.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
      category: 'Web',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
      liveUrl: 'https://kitchen-app.vercel.app',
      githubUrl: 'https://github.com/yourusername/kitchen-app',
    },
    {
      title: 'Recipe Hackathon Project',
      description: 'Kitchen recipe management system built during hackathon with modern features.',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800',
      category: 'Web',
      techStack: ['Next.js', 'Firebase', 'Tailwind CSS'],
      liveUrl: 'https://recipe-app.vercel.app',
      githubUrl: 'https://github.com/yourusername/recipe-app',
    },
    {
      title: 'Pet Adoption Page',
      description: 'Responsive pet adoption platform to help animals find loving homes.',
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800',
      category: 'Web',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://pet-adoption.vercel.app',
      githubUrl: 'https://github.com/yourusername/pet-adoption',
    },
  ]

  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await getProjects()
        // Use Firestore data if available, otherwise keep default
        if (data && data.length > 0) {
          setProjects(data as Project[])
        }
      } catch (error) {
        console.error('Error loading projects:', error)
        // Keep default projects on error
      } finally {
        setIsLoading(false)
      }
    }
    loadProjects()
  }, [])

  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  if (isLoading) {
    return (
      <section id="projects" className="section-padding bg-slate-50 dark:bg-slate-900">
        <div className="container-custom">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading projects...</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="section-padding bg-slate-50 dark:bg-slate-900" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id || index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full card-hover overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-600">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-6xl">
                    {project.category === 'Robotics' ? '🤖' : project.category === 'Python' ? '🐍' : '💻'}
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-secondary text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    {project.liveUrl && (
                      <Button size="sm" variant="default" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
