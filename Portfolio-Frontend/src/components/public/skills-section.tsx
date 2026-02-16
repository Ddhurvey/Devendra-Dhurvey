'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Progress } from '@/components/ui/progress'
import { Loader2 } from 'lucide-react'
import { getSkills } from '@/lib/firebase/admin'

interface Skill {
  id?: string
  name: string
  percentage: number
  category?: string
}

const defaultTechnicalSkills = [
  { name: 'HTML & CSS', percentage: 85 },
  { name: 'Python', percentage: 80 },
  { name: 'JavaScript', percentage: 70 },
  { name: 'Git & GitHub', percentage: 75 },
  { name: 'Arduino', percentage: 65 },
]

const defaultSoftSkills = [
  { name: 'Problem Solving', percentage: 90 },
  { name: 'Adaptability', percentage: 85 },
  { name: 'Critical Thinking', percentage: 88 },
  { name: 'Communication', percentage: 82 },
]

export function SkillsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [technicalSkills, setTechnicalSkills] = useState<Skill[]>(defaultTechnicalSkills)
  const [softSkills, setSoftSkills] = useState<Skill[]>(defaultSoftSkills)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const data = await getSkills()
        if (data && data.length > 0) {
          const technical = data.filter((s: any) => s.category === 'technical' || !s.category)
          const soft = data.filter((s: any) => s.category === 'soft')
          
          if (technical.length > 0) setTechnicalSkills(technical as Skill[])
          if (soft.length > 0) setSoftSkills(soft as Skill[])
        }
      } catch (error) {
        console.error('Error loading skills:', error)
        // Keep default skills if fetch fails
      } finally {
        setIsLoading(false)
      }
    }
    loadSkills()
  }, [])

  const SkillBar = ({ skill, delay }: { skill: { name: string; percentage: number }; delay: number }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium">{skill.name}</span>
        <span className="text-sm text-muted-foreground">{skill.percentage}%</span>
      </div>
      <Progress value={inView ? skill.percentage : 0} className="h-2" />
    </motion.div>
  )

  return (
    <section id="skills" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and abilities I've acquired throughout my journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Technical Skills */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl font-bold mb-8"
            >
              Technical Skills
            </motion.h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={0.3 + index * 0.1} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl font-bold mb-8"
            >
              Soft Skills
            </motion.h3>
            <div className="space-y-6">
              {softSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={0.3 + index * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
