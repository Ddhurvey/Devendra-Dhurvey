'use client'

import { motion } from 'framer-motion'
import { ProfileCard } from './profile-card'
import { Code, Bot, Wrench, Lightbulb } from 'lucide-react'

export function HeroWithProfile() {
  const infoItems = [
    { label: 'Age:', value: '18' },
    { label: 'Residence:', value: 'INDIA' },
    { label: 'Freelance:', value: 'Available' },
    { label: 'Address:', value: 'Himachal, India' },
  ]

  const services = [
    {
      title: 'Web Development',
      description: 'Building clean, responsive, and functional websites using HTML, CSS, and Python (Flask/Django).',
      icon: Code,
    },
    {
      title: 'Robotics & Automation Projects',
      description: 'Designing and programming robots or automation systems that solve real-world problems.',
      icon: Bot,
    },
    {
      title: 'Creative Tech Solutions',
      description: 'Turning innovative ideas into working prototypes – from small tools to complete systems.',
      icon: Wrench,
    },
    {
      title: 'Tech Support & Problem Solving',
      description: 'Helping others with coding issues, debugging, or optimizing small tech projects.',
      icon: Lightbulb,
    },
  ]

  return (
    <section id="home" className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Profile Card */}
          <div className="lg:col-span-1">
            <ProfileCard />
          </div>

          {/* Right: About & Services */}
          <div className="lg:col-span-2 space-y-12">
            {/* About Me */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-8">About Me</h1>
              
              <div className="prose dark:prose-invert max-w-none mb-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  I'm <span className="font-semibold text-foreground">Devendra Dhurvey</span> from{' '}
                  <span className="font-semibold text-foreground">Madhya Pradesh</span>, passionate about{' '}
                  <span className="font-semibold text-foreground">technology, coding, and innovation</span>.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  My tech journey began in 2019 when I won the{' '}
                  <span className="font-semibold text-foreground">Best Robot Design Award</span> at{' '}
                  <span className="font-semibold italic">IIT Indore's Fluxus</span> for my{' '}
                  <span className="font-semibold italic">Robot Soccer</span> project. Since then, I've been exploring ways
                  to use code to solve real-world problems.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Currently, I'm studying at <span className="font-semibold text-foreground">Navgurukul, Dharamshala</span>,
                  learning <span className="font-semibold text-foreground">Python, HTML, and CSS</span>. I believe in{' '}
                  <span className="font-semibold text-foreground">continuous learning</span> and aim to use{' '}
                  <span className="font-semibold text-foreground">technology for social good</span>.
                </p>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {infoItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <span className="px-4 py-2 bg-green-500 text-white font-semibold text-sm rounded whitespace-nowrap">
                      {item.label}
                    </span>
                    <span className="text-muted-foreground font-medium">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* My Services */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-8">My Services</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {services.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
                    >
                      {/* Icon Circle */}
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center">
                          <Icon className="h-8 w-8 text-green-500" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                      <p className="text-muted-foreground">{service.description}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
