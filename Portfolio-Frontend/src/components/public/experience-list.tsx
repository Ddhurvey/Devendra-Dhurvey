'use client'

import { useEffect, useState } from 'react'
import { getExperience } from '@/lib/firebase/admin'
import { Loader2, Briefcase } from 'lucide-react'

interface Experience {
  id?: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  description: string
  logo?: string
  responsibilities?: string[]
}

export function ExperienceList() {
  const [experience, setExperience] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const data = await getExperience()
        // Sort by start date (newest first)
        const sorted = (data as Experience[]).sort((a, b) => 
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        )
        setExperience(sorted)
      } catch (error) {
        console.error('Failed to fetch experience', error)
      } finally {
        setLoading(false)
      }
    }
    fetchExperience()
  }, [])

  if (loading) {
    return (
      <div className="py-10 text-center">
        <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
        <p className="text-sm text-muted-foreground mt-2">Loading experience...</p>
      </div>
    )
  }

  if (experience.length === 0) {
    return (
      <div className="text-center py-8 border rounded-xl bg-muted/5">
        <Briefcase className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No experience details added yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {experience.map((exp) => (
        <div key={exp.id} className="bg-card border rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start hover:shadow-md transition-shadow">
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            {exp.logo ? (
              <img 
                src={exp.logo} 
                alt={exp.company} 
                className="w-20 h-20 object-contain rounded-lg border bg-white p-2" 
              />
            ) : (
              <div className="w-20 h-20 rounded-lg border bg-muted flex items-center justify-center">
                <Briefcase className="w-10 h-10 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
            <p className="text-lg text-muted-foreground mb-1 font-medium">{exp.company}</p>
            <p className="text-sm text-green-600 dark:text-green-400 font-semibold mb-3 bg-green-100 dark:bg-green-900/20 inline-block px-3 py-1 rounded-full">
              {exp.startDate} — {exp.endDate || 'Present'}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              {exp.description}
            </p>
            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 text-left">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
