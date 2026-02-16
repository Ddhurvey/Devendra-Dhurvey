'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Briefcase, Calendar, User } from 'lucide-react'

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const details = [
    { icon: User, label: 'Age', value: '18 years' },
    { icon: MapPin, label: 'Residence', value: 'Himachal Pradesh, India' },
    { icon: Briefcase, label: 'Freelance', value: 'Available' },
    { icon: Calendar, label: 'Address', value: 'Dharamshala, India' },
  ]

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get to know more about who I am, what I do, and my journey in technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-20" />
              <div className="relative w-full h-full bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center text-white">
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <p className="text-xl font-semibold">Robotics Enthusiast</p>
                  <p className="text-sm opacity-90">IIT Indore Award Winner</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold">My Story</h3>
            <p className="text-muted-foreground leading-relaxed">
              I am an 18-year-old tech enthusiast from Himachal Pradesh, India, passionate about
              technology, coding, and innovation. My journey started with robotics, where I won
              the <strong>Best Robot Design Award at IIT Indore (Fluxus 2019)</strong> for a
              Robot Soccer project.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently studying at <strong>Navgurukul, Dharamshala</strong>, I am learning
              full-stack development with Python, HTML, CSS, and JavaScript. My goal is to
              leverage technology for social good and create solutions that make a positive impact
              on society.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {details.map((detail, index) => (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="card-hover">
                    <CardContent className="p-4 flex items-start space-x-3">
                      <detail.icon className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="text-sm text-muted-foreground">{detail.label}</p>
                        <p className="font-semibold">{detail.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
