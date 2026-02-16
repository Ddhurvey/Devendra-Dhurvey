// Profile Assets
export const PROFILE_IMAGE = 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg'
export const LOGO_IMAGE = 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045762/Gemini_Generated_Image_ya6vsvya6vsvya6v-removebg-preview_ifdytl.png'

// Personal Information
export const PERSONAL_INFO = {
  name: 'Devendra Dhurvey',
  firstName: 'Devendra',
  lastName: 'Dhurvey',
  age: 18,
  location: 'Himachal Pradesh, India',
  city: 'Dharamshala',
  country: 'India',
  email: 'devendra@example.com',
  phone: '+91 1234567890',
  
  roles: [
    'Full-Stack Web Developer',
    'Robotics & Automation Enthusiast',
    'Python Developer',
    'Problem Solver',
  ],
  
  tagline: 'Building Scalable, Meaningful, and Socially Impactful Technology',
  
  bio: 'I began my technology journey through robotics and won the Best Robot Design Award at IIT Indore (Fluxus 2019). Currently studying full-stack development at Navgurukul, Dharamshala. I focus on building scalable, meaningful, and socially impactful technology.',
  
  achievements: [
    'Best Robot Design Award - IIT Indore (Fluxus 2019)',
    'Full-Stack Development Student at Navgurukul',
  ],
  
  socials: {
    github: 'https://github.com/devendra-dhurvey',
    linkedin: 'https://linkedin.com/in/devendra-dhurvey',
    twitter: 'https://twitter.com/devendra',
    instagram: 'https://instagram.com/devendra',
  },
}

// Site Configuration
export const SITE_CONFIG = {
  name: 'Devendra Dhurvey - Portfolio',
  title: 'Devendra Dhurvey | Full-Stack Developer & Robotics Enthusiast',
  description: 'Portfolio of Devendra Dhurvey - An 18-year-old full-stack web developer, robotics enthusiast, and Python developer from Himachal Pradesh, India. Building scalable, meaningful, and socially impactful technology.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ogImage: PROFILE_IMAGE,
  keywords: [
    'Devendra Dhurvey',
    'full-stack developer',
    'web developer',
    'robotics enthusiast',
    'python developer',
    'portfolio',
    'Navgurukul',
    'Dharamshala',
    'India',
  ],
}
