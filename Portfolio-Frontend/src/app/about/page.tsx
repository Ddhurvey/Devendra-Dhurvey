import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { EducationList } from '@/components/public/education-list'
import { ExperienceList } from '@/components/public/experience-list'
import { Briefcase, GraduationCap } from 'lucide-react'

export default function AboutPage() {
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
              <h1 className="text-4xl md:text-5xl font-bold mb-8">About Me</h1>

              <div className="space-y-6 text-lg">
                <p className="text-muted-foreground leading-relaxed">
                  I'm <span className="font-semibold text-foreground">Devendra Dhurvey</span> from{' '}
                  <span className="font-semibold text-foreground">Madhya Pradesh</span>, passionate about{' '}
                  <span className="font-semibold text-foreground">technology, coding, and innovation</span>.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  My tech journey began in 2019 when I won the{' '}
                  <span className="font-semibold text-foreground">Best Robot Design Award</span> at{' '}
                  <span className="font-semibold italic">IIT Indore's Fluxus</span> for my{' '}
                  <span className="font-semibold italic">Robot Soccer</span> project. Since then, I've been exploring ways
                  to use code to solve real-world problems.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Currently, I'm studying at <span className="font-semibold text-foreground">Navgurukul, Dharamshala</span>,
                  learning <span className="font-semibold text-foreground">Python, HTML, and CSS</span>. I believe in{' '}
                  <span className="font-semibold text-foreground">continuous learning</span> and aim to use{' '}
                  <span className="font-semibold text-foreground">technology for social good</span>.
                </p>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-6 pt-8">
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Age:</span>
                    <span className="text-muted-foreground font-medium">18</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Residence:</span>
                    <span className="text-muted-foreground font-medium">INDIA</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Freelance:</span>
                    <span className="text-muted-foreground font-medium">Available</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Address:</span>
                    <span className="text-muted-foreground font-medium">Himachal, India</span>
                  </div>
                </div>

                {/* Resume Section */}
                <div className="pt-12">
                  <h2 className="text-3xl font-bold mb-8">Resume</h2>
                  
                  <div className="grid xl:grid-cols-2 gap-8">
                    {/* Experience Column */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
                        <Briefcase className="w-5 h-5" /> Experience
                      </h3>
                      <ExperienceList />
                    </div>

                    {/* Education Column */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
                        <GraduationCap className="w-5 h-5" /> Education
                      </h3>
                      <EducationList />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
