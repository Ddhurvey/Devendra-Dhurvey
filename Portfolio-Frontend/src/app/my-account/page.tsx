import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { User, Mail, Lock, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function MyAccountPage() {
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
              <h1 className="text-4xl font-bold mb-8">My Account</h1>

              <div className="grid md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-card border rounded-xl p-6">
                <div className="text-center mb-6">
                  <img
                    src="https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg"
                    alt="Profile"
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold">Devendra Dhurvey</h3>
                  <p className="text-sm text-muted-foreground">devendra@example.com</p>
                </div>
                <nav className="space-y-2">
                  <button className="w-full text-left px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium">
                    Profile
                  </button>
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-accent transition-colors">
                    Orders
                  </button>
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-accent transition-colors">
                    Settings
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2">
              <div className="bg-card border rounded-xl p-6">
                <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="Devendra" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Dhurvey" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="devendra@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+91 1234567890" />
                  </div>
                  <Button>Save Changes</Button>
                </form>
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
