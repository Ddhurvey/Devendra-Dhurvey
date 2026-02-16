import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { ProfileCard } from '@/components/public/profile-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Mail, Phone, Briefcase } from 'lucide-react'

export default function ContactPage() {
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
              <h1 className="text-4xl md:text-5xl font-bold mb-8">Get in Touch</h1>

              {/* Map */}
              <div className="mb-8 rounded-xl overflow-hidden border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.045580895!2d76.31842!3d32.23877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b53e2b5c4f2ab%3A0x4f1a6d8e0c9b4e9f!2sNavgurukul%20Dharamsala%20Campus!5e0!3m2!1sen!2sin!4v1644000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale"
                ></iframe>
                <div className="bg-green-500 text-white p-4 text-center">
                  <p className="font-semibold">NavGurukul Dharamsala Campus</p>
                  <a href="#" className="text-sm underline">View larger map</a>
                </div>
              </div>

              {/* Contact Info Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-4">
                  <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Address:</span>
                  <span className="text-muted-foreground font-medium">Himachal India</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Email:</span>
                  <a href="mailto:devendradhur85@gmail.com" className="text-blue-500 font-medium hover:underline">
                    devendradhur85@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Phone:</span>
                  <a href="tel:+918236803332" className="text-blue-500 font-medium hover:underline">
                    +91 82368 03332
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="px-4 py-2 bg-green-500 text-white font-semibold rounded">Freelance:</span>
                  <span className="text-muted-foreground font-medium">Available</span>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card border rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">Contact Form</h2>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Write your message here..."
                      rows={6}
                      className="w-full"
                    />
                  </div>

                  <Button type="submit" className="w-full md:w-auto px-8">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Comment Section */}
              <div className="mt-8 bg-card border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4">Write a comment</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Logged in as <span className="font-medium">devendra</span>. <a href="#" className="text-blue-500 hover:underline">Log out?</a>
                </p>
                <Textarea
                  placeholder="Comment"
                  rows={4}
                  className="w-full mb-4"
                />
                <Button>Submit</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
