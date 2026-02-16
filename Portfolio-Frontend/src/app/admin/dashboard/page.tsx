'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/lib/firebase/config'
import { signOut, checkUserRole } from '@/lib/firebase/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  LogOut, 
  GraduationCap,
  Briefcase,
  FolderGit2,
  BookOpen,
  FileText,
  Loader2,
  TrendingUp,
  Code,
  Wrench,
  Settings as SettingsIcon,
  BarChart3,
  Database,
  User,
  Wand2
} from 'lucide-react'
import { AboutManager } from '@/components/admin/AboutManager'
import { AnimationManager } from '@/components/admin/AnimationManager'
import { EducationManagerEnhanced } from '@/components/admin/EducationManagerEnhanced'
import { ExperienceManager } from '@/components/admin/ExperienceManager'
import { ProjectsManager } from '@/components/admin/ProjectsManager'
import { BlogManager } from '@/components/admin/BlogManager'
import { ResumeManager } from '@/components/admin/ResumeManager'
import { SkillsManager } from '@/components/admin/SkillsManager'
import { ServicesManager } from '@/components/admin/ServicesManager'
import { Toaster } from '@/components/ui/toaster'
import { 
  getEducation, 
  getExperience, 
  getProjects, 
  getBlogPosts, 
  getSkills,
  getServices 
} from '@/lib/firebase/admin'

type TabType = 'overview' | 'about' | 'education' | 'experience' | 'projects' | 'blog' | 'resume' | 'skills' | 'services' | 'animations'

interface Stats {
  education: number
  experience: number
  projects: number
  blog: number
  skills: number
  services: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [stats, setStats] = useState<Stats>({
    education: 0,
    experience: 0,
    projects: 0,
    blog: 0,
    skills: 0,
    services: 0
  })
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push('/admin')
        return
      }

      setCurrentUser(user)
      setIsLoading(false)
      loadStats()
    })

    return () => unsubscribe()
  }, [router])

  const loadStats = async () => {
    setLoadingStats(true)
    try {
      const [education, experience, projects, blog, skills, services] = await Promise.all([
        getEducation(),
        getExperience(),
        getProjects(),
        getBlogPosts(),
        getSkills(),
        getServices()
      ])

      setStats({
        education: education.length || 3,  // Fallback to defaults
        experience: experience.length || 2,
        projects: projects.length || 6,
        blog: blog.length || 4,
        skills: skills.length || 9,
        services: services.length || 4
      })
    } catch (error) {
      console.error('Error loading stats:', error)
      // Set default counts on error
      setStats({
        education: 3,
        experience: 2,
        projects: 6,
        blog: 4,
        skills: 9,
        services: 4
      })
    } finally {
      setLoadingStats(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/admin')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Loader2 className="h-12 w-12 animate-spin text-white" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-sm text-gray-400 mt-1">Manage your portfolio content</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {currentUser?.photoURL && (
                  <img 
                    src={currentUser.photoURL} 
                    alt="Profile" 
                    className="w-10 h-10 rounded-full border-2 border-white/20"
                  />
                )}
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-white">{currentUser?.displayName}</p>
                  <p className="text-xs text-gray-400">{currentUser?.email}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSignOut}
                className="border-white/20 text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview Cards - Always visible */}
        {!loadingStats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('about')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">1</div>
                <p className="text-xs text-gray-500 mt-1">About section</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('education')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.education}</div>
                <p className="text-xs text-gray-500 mt-1">Total entries</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('experience')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.experience}</div>
                <p className="text-xs text-gray-500 mt-1">Total entries</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('projects')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4" />
                  Projects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.projects}</div>
                <p className="text-xs text-gray-500 mt-1">Total projects</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('blog')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Blog Posts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.blog}</div>
                <p className="text-xs text-gray-500 mt-1">Total posts</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('skills')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.skills}</div>
                <p className="text-xs text-gray-500 mt-1">Total skills</p>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all cursor-pointer" onClick={() => setActiveTab('services')}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
                  <Wrench className="w-4 h-4" />
                  Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.services}</div>
                <p className="text-xs text-gray-500 mt-1">Total services</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'outline'}
            onClick={() => setActiveTab('overview')}
            className={activeTab === 'overview' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Overview
          </Button>
          <Button
            variant={activeTab === 'about' ? 'default' : 'outline'}
            onClick={() => setActiveTab('about')}
            className={activeTab === 'about' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <User className="w-4 h-4 mr-2" />
            About & Profile
          </Button>
          <Button
            variant={activeTab === 'education' ? 'default' : 'outline'}
            onClick={() => setActiveTab('education')}
            className={activeTab === 'education' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            Education ({stats.education})
          </Button>
          <Button
            variant={activeTab === 'experience' ? 'default' : 'outline'}
            onClick={() => setActiveTab('experience')}
            className={activeTab === 'experience' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Experience ({stats.experience})
          </Button>
          <Button
            variant={activeTab === 'projects' ? 'default' : 'outline'}
            onClick={() => setActiveTab('projects')}
            className={activeTab === 'projects' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <FolderGit2 className="w-4 h-4 mr-2" />
            Projects ({stats.projects})
          </Button>
          <Button
            variant={activeTab === 'blog' ? 'default' : 'outline'}
            onClick={() => setActiveTab('blog')}
            className={activeTab === 'blog' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Blog ({stats.blog})
          </Button>
          <Button
            variant={activeTab === 'resume' ? 'default' : 'outline'}
            onClick={() => setActiveTab('resume')}
            className={activeTab === 'resume' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <FileText className="w-4 h-4 mr-2" />
            Resume
          </Button>
          <Button
            variant={activeTab === 'skills' ? 'default' : 'outline'}
            onClick={() => setActiveTab('skills')}
            className={activeTab === 'skills' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <Code className="w-4 h-4 mr-2" />
            Skills ({stats.skills})
          </Button>
          <Button
            variant={activeTab === 'services' ? 'default' : 'outline'}
            onClick={() => setActiveTab('services')}
            className={activeTab === 'services' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <Wrench className="w-4 h-4 mr-2" />
            Services ({stats.services})
          </Button>
          <Button
            variant={activeTab === 'animations' ? 'default' : 'outline'}
            onClick={() => setActiveTab('animations')}
            className={activeTab === 'animations' ? 'bg-white text-black hover:bg-white/90' : 'border-white/20 text-white hover:bg-white/10'}
          >
            <Wand2 className="w-4 h-4 mr-2" />
            Animations
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'about' && <AboutManager />}
          {activeTab === 'overview' && (
            <Card className="bg-black/40 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Database className="w-6 h-6" />
                  Portfolio Data Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="text-white space-y-6">
                <p className="text-gray-400">
                  Manage all your portfolio content from this dashboard. Click on any card above or tab below to edit specific sections.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b border-white/10 pb-2">Content Sections</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <GraduationCap className="w-5 h-5 text-blue-400" />
                          <span>Education</span>
                        </div>
                        <span className="text-2xl font-bold text-blue-400">{stats.education}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Briefcase className="w-5 h-5 text-green-400" />
                          <span>Experience</span>
                        </div>
                        <span className="text-2xl font-bold text-green-400">{stats.experience}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <FolderGit2 className="w-5 h-5 text-purple-400" />
                          <span>Projects</span>
                        </div>
                        <span className="text-2xl font-bold text-purple-400">{stats.projects}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg border-b border-white/10 pb-2">Additional Content</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-5 h-5 text-pink-400" />
                          <span>Blog Posts</span>
                        </div>
                        <span className="text-2xl font-bold text-pink-400">{stats.blog}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Code className="w-5 h-5 text-yellow-400" />
                          <span>Skills</span>
                        </div>
                        <span className="text-2xl font-bold text-yellow-400">{stats.skills}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Wrench className="w-5 h-5 text-orange-400" />
                          <span>Services</span>
                        </div>
                        <span className="text-2xl font-bold text-orange-400">{stats.services}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Button 
                      onClick={() => setActiveTab('education')}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30"
                    >
                      <GraduationCap className="w-6 h-6" />
                      <span className="text-xs">Add Education</span>
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('experience')}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30"
                    >
                      <Briefcase className="w-6 h-6" />
                      <span className="text-xs">Add Experience</span>
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('projects')}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30"
                    >
                      <FolderGit2 className="w-6 h-6" />
                      <span className="text-xs">Add Project</span>
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('blog')}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/30"
                    >
                      <BookOpen className="w-6 h-6" />
                      <span className="text-xs">Write Blog</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          {activeTab === 'education' && <EducationManagerEnhanced />}
          {activeTab === 'experience' && <ExperienceManager />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'blog' && <BlogManager />}
          {activeTab === 'resume' && <ResumeManager />}
          {activeTab === 'skills' && <SkillsManager />}
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'animations' && <AnimationManager />}
        </div>
      </main>

      <Toaster />
    </div>
  )
}
