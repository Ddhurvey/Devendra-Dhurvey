'use client'

import { useEffect, useState } from 'react'
import { getEducation } from '@/lib/firebase/admin'
import { Loader2, GraduationCap } from 'lucide-react'

interface Education {
  id?: string
  institution: string
  degree: string
  startDate: string
  endDate: string
  description: string
  logo?: string
}

export function EducationList() {
  const [education, setEducation] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const data = await getEducation()
        // Sort by start date (newest first)
        const sorted = (data as Education[]).sort((a, b) => 
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        )
        setEducation(sorted)
      } catch (error) {
        console.error('Failed to fetch education', error)
      } finally {
        setLoading(false)
      }
    }
    fetchEducation()
  }, [])

  if (loading) {
    return (
      <div className="py-10 text-center">
        <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
        <p className="text-sm text-muted-foreground mt-2">Loading education...</p>
      </div>
    )
  }

  if (education.length === 0) {
    return (
      <div className="text-center py-8 border rounded-xl bg-muted/5">
        <GraduationCap className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No education details added yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {education.map((edu) => (
        <div key={edu.id} className="bg-card border rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start hover:shadow-md transition-shadow">
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            {edu.logo ? (
              <img 
                src={edu.logo} 
                alt={edu.institution} 
                className="w-20 h-20 object-contain rounded-lg border bg-white p-2" 
              />
            ) : (
              <div className="w-20 h-20 rounded-lg border bg-muted flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
            <p className="text-lg text-muted-foreground mb-1 font-medium">{edu.institution}</p>
            <p className="text-sm text-green-600 dark:text-green-400 font-semibold mb-3 bg-green-100 dark:bg-green-900/20 inline-block px-3 py-1 rounded-full">
              {edu.startDate} — {edu.endDate || 'Present'}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {edu.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
