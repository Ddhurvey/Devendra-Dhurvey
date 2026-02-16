import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'Navgurukul Kitchen Management application',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500',
    link: 'https://kitchen-app.vercel.app',
    type: 'Link'
  },
  {
    id: 2,
    title: 'Recipe (Kitchen Hackathon Project)',
    image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500',
    link: 'https://recipe-app.vercel.app',
    type: 'Link'
  },
  {
    id: 3,
    title: 'Portfolio',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500',
    link: 'https://portfolio-demo.vercel.app',
    type: 'Link'
  },
  {
    id: 4,
    title: 'Pet Adoption Page (Responsive)',
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=500',
    link: 'https://pet-adoption.vercel.app',
    type: 'Link'
  },
  {
    id: 5,
    title: 'Swiggy Clone',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500',
    link: 'https://swiggy-clone-demo.vercel.app',
    type: 'Link'
  },
  {
    id: 6,
    title: 'University web design',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500',
    link: 'https://university-web.vercel.app',
    type: 'Link'
  },
]

export default function WorksPage() {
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
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl md:text-5xl font-bold">Projects</h1>
                <div className="flex gap-2">
                  <Button variant="link" className="text-green-500">All</Button>
                  <Button variant="link" className="text-muted-foreground">Link</Button>
                </div>
              </div>

              {/* Projects Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div key={project.id} className="group relative bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="font-semibold text-lg mb-3 line-clamp-2">{project.title}</h3>
                      <Link 
                        href={project.link}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-green-500 text-sm hover:gap-3 transition-all"
                      >
                        {project.type}
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
