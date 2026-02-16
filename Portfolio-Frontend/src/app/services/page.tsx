import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { Code, Bot, Wrench, Lightbulb } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Building clean, responsive, and functional websites using HTML, CSS, and Python (Flask/Django).',
      icon: Code,
    },
    {
      id: 2,
      title: 'Robotics & Automation Projects',
      description: 'Designing and programming robots or automation systems that solve real-world problems.',
      icon: Bot,
    },
    {
      id: 3,
      title: 'Creative Tech Solutions',
      description: 'Turning innovative ideas into working prototypes – from small tools to complete systems.',
      icon: Wrench,
    },
    {
      id: 4,
      title: 'Tech Support & Problem Solving',
      description: 'Helping others with coding issues, debugging, or optimizing small tech projects.',
      icon: Lightbulb,
    },
  ]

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
              <h1 className="text-4xl md:text-5xl font-bold mb-12">My Services</h1>

              {/* Services Grid - 2x2 */}
              <div className="grid md:grid-cols-2 gap-8">
                {services.map((service) => {
                  const Icon = service.icon
                  return (
                    <div
                      key={service.id}
                      className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300"
                    >
                      {/* Icon Circle */}
                      <div className="flex justify-center mb-6">
                        <div className="w-20 h-20 rounded-full border-4 border-green-500 flex items-center justify-center">
                          <Icon className="h-10 w-10 text-green-500" />
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                      
                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* CTA */}
              <div className="mt-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-border rounded-xl p-8 text-center">
                <h3 className="text-2xl font-bold mb-3">Interested in working together?</h3>
                <p className="text-muted-foreground mb-6">
                  Let's discuss your project and see how I can help
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
