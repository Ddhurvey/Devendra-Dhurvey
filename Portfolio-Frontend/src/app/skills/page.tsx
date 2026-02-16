import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'

export default function SkillsPage() {
  const skillCategories = [
    {
      category: 'Soft Skills',
      skills: [
        { name: 'Problem Solving', level: 90 },
        { name: 'Adaptability', level: 85 },
        { name: 'Critical Thinking', level: 88 },
        { name: 'Communication', level: 82 },
        { name: 'Teamwork', level: 87 },
        { name: 'Time Management', level: 80 },
      ]
    },
    {
      category: 'Frontend Development',
      skills: [
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'React', level: 85 },
        { name: 'Next.js', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'TypeScript', level: 75 },
      ]
    },
    {
      category: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 75 },
        { name: 'Python', level: 80 },
        { name: 'Express.js', level: 70 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'MongoDB', level: 75 },
        { name: 'Firebase', level: 80 },
      ]
    },
    {
      category: 'Tools & Technologies',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Figma', level: 70 },
        { name: 'Vercel', level: 85 },
        { name: 'Docker', level: 60 },
        { name: 'Linux', level: 70 },
      ]
    }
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                My <span className="text-primary">Skills</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-12">
                Technologies and abilities I've acquired throughout my journey
              </p>

              <div className="space-y-12">
                {skillCategories.map((category) => (
                  <div key={category.category}>
                    <h2 className="text-2xl font-bold mb-6 text-green-500">{category.category}</h2>
                    <div className="space-y-6">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-foreground">{skill.name}</span>
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-3 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-card border rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-3">🎯 Focus Areas</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Full-Stack Web Development</li>
                    <li>• Modern JavaScript Frameworks</li>
                    <li>• Responsive & Mobile-First Design</li>
                    <li>• Database Management</li>
                    <li>• RESTful API Development</li>
                  </ul>
                </div>
                <div className="bg-card border rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-3">📚 Currently Learning</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Advanced TypeScript</li>
                    <li>• GraphQL & Apollo</li>
                    <li>• AWS Cloud Services</li>
                    <li>• Microservices Architecture</li>
                    <li>• Testing (Jest, Cypress)</li>
                  </ul>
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
