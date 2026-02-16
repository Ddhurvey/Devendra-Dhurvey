'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { FolderKanban, Award, Coffee, Users } from 'lucide-react'
import { getProjects, getExperience, getBlogPosts } from '@/lib/firebase/admin'

export function StatsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [stats, setStats] = useState([
    { icon: FolderKanban, label: 'Projects Completed', value: 6, suffix: '+' },
    { icon: Award, label: 'Years Experience', value: 2, suffix: '+' },
    { icon: Coffee, label: 'Blog Posts', value: 4, suffix: '' },
    { icon: Users, label: 'Technologies', value: 10, suffix: '+' },
  ])

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [projects, experience, blogs] = await Promise.all([
          getProjects(),
          getExperience(),
          getBlogPosts()
        ])

        // Only update if we have data from Firestore
        if (projects.length > 0 || experience.length > 0 || blogs.length > 0) {
          setStats([
            { icon: FolderKanban, label: 'Projects Completed', value: projects.length || 6, suffix: '+' },
            { icon: Award, label: 'Years Experience', value: experience.length || 2, suffix: '+' },
            { icon: Coffee, label: 'Blog Posts', value: blogs.filter((b: any) => b.published !== false).length || 4, suffix: '' },
            { icon: Users, label: 'Technologies', value: 10, suffix: '+' },
          ])
        }
      } catch (error) {
        console.error('Error loading stats:', error)
        // Keep default stats on error
      }
    }
    loadStats()
  }, [])

  return (
    <section className="section-padding bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {inView && <CountUp end={stat.value} duration={2.5} />}
                {stat.suffix}
              </div>
              <p className="text-sm md:text-base opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
