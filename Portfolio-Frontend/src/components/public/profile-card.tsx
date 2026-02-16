'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, Briefcase, Home as HomeIcon, Instagram, Linkedin, Github, Mail, Phone, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ProfileCard() {
  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Mail, href: 'mailto:devendra@example.com', label: 'Email' },
    { icon: Phone, href: 'tel:+911234567890', label: 'Phone' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="lg:sticky lg:top-24 bg-card border border-border rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />
      
      {/* Profile Image */}
      <div className="relative">
        <img
          src="https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045762/Gemini_Generated_Image_ya6vsvya6vsvya6v-removebg-preview_ifdytl.png"
          alt="Devendra Dhurvey"
          className="w-full aspect-[3/4] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h2 className="text-3xl font-bold mb-2">Devendra Dhurvey</h2>
          <p className="text-green-400 font-medium">Web Designer</p>
        </div>
      </div>

      {/* Social Links */}
      <div className="relative p-6 border-t border-border/50">
        <div className="flex items-center justify-center gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label={social.label}
              >
                <Icon className="h-4 w-4" />
              </a>
            )
          })}
        </div>
      </div>

      {/* Open Resume Button */}
      <div className="relative p-6 pt-0">
        <Button
          variant="outline"
          className="w-full border-2 group"
          asChild
        >
          <a href="/resume" target="_blank">
            OPEN RESUME
            <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </div>
    </motion.div>
  )
}
