'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code, Bot, Lightbulb, Wrench } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description:
      'Building modern, responsive websites using the latest technologies and best practices. From landing pages to full-stack applications.',
  },
  {
    icon: Bot,
    title: 'Robotics & Automation',
    description:
      'Designing and developing robotic systems and automation solutions using Arduino and Python. Experience in competition robotics.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Tech Solutions',
    description:
      'Creating innovative solutions that bridge technology and real-world problems. Focus on projects with social impact.',
  },
  {
    icon: Wrench,
    title: 'Tech Support & Problem Solving',
    description:
      'Providing technical support and solving complex problems with creative approaches. Experienced in debugging and optimization.',
  },
]

export function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="services" className="section-padding bg-slate-50 dark:bg-slate-900" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            What I offer to help bring your ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full card-hover glass">
                <CardHeader>
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
