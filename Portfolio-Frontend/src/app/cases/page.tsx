import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { FileText, Briefcase, Code2, Trophy, Award } from 'lucide-react'

const caseStudies = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    client: 'Tech Store',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    results: '+45% conversion rate',
    icon: Briefcase
  },
  {
    id: 2,
    title: 'Mobile App Development',
    client: 'Startup Inc',
    category: 'Mobile Development',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    results: '100K+ downloads',
    icon: Code2
  },
  {
    id: 3,
    title: 'Brand Identity Design',
    client: 'Creative Agency',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800',
    results: 'Award winning design',
    icon: Trophy
  },
]

export default function CasesPage() {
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
              <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Case Studies</h1>
            <p className="text-muted-foreground text-lg">
              Real-world projects and success stories
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => {
              const Icon = study.icon
              return (
                <div
                  key={study.id}
                  className="group bg-card border rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-2">
                        {study.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{study.title}</h3>
                        <p className="text-sm text-muted-foreground">{study.client}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Results:</span>
                        <span className="text-sm font-semibold text-green-500">{study.results}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
              </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
