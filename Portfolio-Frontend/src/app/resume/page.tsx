'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { Button } from '@/components/ui/button'
import { Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Loader2 } from 'lucide-react'
import { getExperience, getEducation, getSettings } from '@/lib/firebase/admin'

interface Experience {
  id?: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
  logo?: string
}

interface Education {
  id?: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  description: string
}

export default function ResumePage() {
  const defaultExperiences: Experience[] = [
    {
      company: 'Indimums',
      position: 'E-commerce Operations Specialist',
      startDate: '2026-01',
      endDate: 'Present',
      description: 'Working in e-commerce operations, contributing to digital commerce workflows, order management, and platform growth while gaining hands-on industry experience.',
    },
    {
      company: 'Navgurukul',
      position: 'Student & Web Developer',
      startDate: '2025-01',
      endDate: 'Present',
      description: 'Building responsive websites and learning full-stack development through real-world projects. Creating modern web applications using React, Next.js, and Node.js.',
    },
  ]

  const defaultEducation: Education[] = [
    {
      institution: 'Navgurukul',
      degree: 'School of Programming',
      field: 'Web Development',
      startDate: '2025-01',
      endDate: 'Present',
      description: 'Learning Python, HTML, CSS, JavaScript, and life skills through hands-on coding projects. Focus on full-stack development and software engineering principles.',
    },
    {
      institution: 'IGNOU',
      degree: 'Bachelor of Computer Applications (BCA)',
      field: 'Computer Science',
      startDate: '2025-06',
      endDate: 'Present',
      description: 'Distance learning BCA program covering programming fundamentals, data structures, database management, and software engineering.',
    },
    {
      institution: 'Saraswati Higher Secondary School',
      degree: '12th Senior Secondary',
      field: 'Science (PCM)',
      startDate: '2024-04',
      endDate: '2025-03',
      description: 'Completed senior secondary education with a focus on Physics, Chemistry, and Mathematics.',
    },
  ]

  const [experiences, setExperiences] = useState<Experience[]>(defaultExperiences)
  const [education, setEducation] = useState<Education[]>(defaultEducation)
  const [resumeUrl, setResumeUrl] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [expData, eduData, settings] = await Promise.all([
          getExperience(),
          getEducation(),
          getSettings()
        ])
        
        // Use Firestore data if available, otherwise keep default
        if (expData && expData.length > 0) {
          setExperiences(expData as Experience[])
        }
        if (eduData && eduData.length > 0) {
          setEducation(eduData as Education[])
        }
        setResumeUrl(settings?.resumeUrl || '')
      } catch (error) {
        console.error('Error loading resume data:', error)
        // Keep default data on error
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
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
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-bold">Resume</h1>
                {resumeUrl && (
                  <Button asChild>
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </a>
                  </Button>
                )}
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <span className="ml-3 text-muted-foreground">Loading resume...</span>
                </div>
              ) : (
                <>
                  {/* Experience Section */}
                  <section className="mb-12">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold">Experience</h2>
                    </div>
                    
                    <div className="space-y-6">
                      {experiences.map((exp, index) => (
                        <div key={exp.id || index} className="bg-card border rounded-xl p-6 relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-green-500">
                          <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                            <div>
                              <h3 className="text-xl font-semibold">{exp.position}</h3>
                              <p className="text-sm text-muted-foreground">{exp.company}</p>
                            </div>
                            <span className="px-3 py-1 bg-green-500 text-white text-sm rounded whitespace-nowrap">
                              {exp.startDate} - {exp.endDate || 'Present'}
                            </span>
                          </div>
                          <p className="text-muted-foreground">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Education Section */}
                  <section className="mb-12">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold">Education</h2>
                    </div>

                    <div className="space-y-6">
                      {education.map((edu, index) => (
                        <div key={edu.id || index} className="bg-card border rounded-xl p-6">
                          <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                            <div className="flex-1">
                              <h3 className="text-xl font-semibold">{edu.degree}</h3>
                              <p className="text-sm text-muted-foreground">{edu.institution} - {edu.field}</p>
                            </div>
                            <span className="px-3 py-1 bg-green-500 text-white text-sm rounded whitespace-nowrap">
                              {edu.startDate} - {edu.endDate || 'Present'}
                            </span>
                          </div>
                          <p className="text-muted-foreground mt-3">{edu.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
