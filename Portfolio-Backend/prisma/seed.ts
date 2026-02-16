import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create Admin User
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'admin123456',
    12
  )

  const admin = await prisma.admin.upsert({
    where: { email: 'admin@devendradhurvey.com' },
    update: {},
    create: {
      email: 'admin@devendradhurvey.com',
      password: hashedPassword,
      name: 'Devendra Dhurvey',
      role: 'admin',
    },
  })

  console.log('✅ Admin created:', admin.email)

  // Create Hero Section
  const hero = await prisma.hero.upsert({
    where: { id: 'hero-1' },
    update: {},
    create: {
      id: 'hero-1',
      name: 'Devendra Dhurvey',
      tagline: 'Building Scalable, Meaningful, and Socially Impactful Technology',
      description:
        'I began my technology journey through robotics and won the Best Robot Design Award at IIT Indore (Fluxus 2019). Currently studying full-stack development at Navgurukul, Dharamshala.',
      roles: ['Full-Stack Web Developer', 'Robotics & Automation Enthusiast', 'Python Developer', 'Problem Solver'],
      profileImage: 'https://res.cloudinary.com/dmmynp0dg/image/upload/v1771045711/IMG_20260201_114550660_m8noi1.jpg',
      resumeUrl: '/resume.pdf',
    },
  })

  console.log('✅ Hero section created')

  // Create About Section
  const about = await prisma.about.upsert({
    where: { id: 'about-1' },
    update: {},
    create: {
      id: 'about-1',
      title: 'About Me',
      description:
        'I am an 18-year-old tech enthusiast from Himachal Pradesh, India, passionate about technology, coding, and innovation.',
      age: 18,
      residence: 'Himachal Pradesh, India',
      address: 'Dharamshala, India',
      freelance: true,
      story:
        'My journey started with robotics, where I won the Best Robot Design Award at IIT Indore (Fluxus 2019) for a Robot Soccer project. Currently studying at Navgurukul, Dharamshala, I am learning full-stack development with Python, HTML, CSS, and JavaScript. My goal is to leverage technology for social good and create solutions that make a positive impact on society.',
    },
  })

  console.log('✅ About section created')

  // Create Services
  const services = [
    {
      title: 'Web Development',
      description:
        'Building modern, responsive websites using the latest technologies and best practices.',
      icon: 'Code',
      order: 1,
    },
    {
      title: 'Robotics & Automation',
      description:
        'Designing and developing robotic systems and automation solutions using Arduino and Python.',
      icon: 'Bot',
      order: 2,
    },
    {
      title: 'Creative Tech Solutions',
      description:
        'Creating innovative solutions that bridge technology and real-world problems.',
      icon: 'Lightbulb',
      order: 3,
    },
    {
      title: 'Tech Support & Problem Solving',
      description:
        'Providing technical support and solving complex problems with creative approaches.',
      icon: 'Wrench',
      order: 4,
    },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: `service-${service.order}` },
      update: {},
      create: {
        id: `service-${service.order}`,
        ...service,
      },
    })
  }

  console.log('✅ Services created')

  // Create Skills
  const skills = [
    { name: 'HTML & CSS', category: 'technical', percentage: 85, order: 1 },
    { name: 'Python', category: 'technical', percentage: 80, order: 2 },
    { name: 'JavaScript', category: 'technical', percentage: 70, order: 3 },
    { name: 'Git & GitHub', category: 'tools', percentage: 75, order: 4 },
    { name: 'Arduino', category: 'technical', percentage: 65, order: 5 },
    { name: 'Problem Solving', category: 'soft', percentage: 90, order: 6 },
    { name: 'Adaptability', category: 'soft', percentage: 85, order: 7 },
    { name: 'Critical Thinking', category: 'soft', percentage: 88, order: 8 },
  ]

  for (const skill of skills) {
    await prisma.skill.upsert({
      where: { id: `skill-${skill.order}` },
      update: {},
      create: {
        id: `skill-${skill.order}`,
        ...skill,
      },
    })
  }

  console.log('✅ Skills created')

  // Create Stats
  const stats = [
    { label: 'Projects Completed', value: 15, icon: 'FolderKanban', order: 1 },
    { label: 'Awards Won', value: 2, icon: 'Award', order: 2 },
    { label: 'Coffee Cups', value: 150, icon: 'Coffee', suffix: '+', order: 3 },
    { label: 'Happy Clients', value: 8, icon: 'Users', order: 4 },
  ]

  for (const stat of stats) {
    await prisma.stat.upsert({
      where: { id: `stat-${stat.order}` },
      update: {},
      create: {
        id: `stat-${stat.order}`,
        ...stat,
      },
    })
  }

  console.log('✅ Stats created')

  // Create Contact Info
  const contactInfo = await prisma.contactInfo.upsert({
    where: { id: 'contact-1' },
    update: {},
    create: {
      id: 'contact-1',
      email: 'devendra@example.com',
      phone: '+91 1234567890',
      address: 'Dharamshala, Himachal Pradesh, India',
      linkedin: 'https://linkedin.com/in/devendra-dhurvey',
      github: 'https://github.com/devendra-dhurvey',
      twitter: 'https://twitter.com/devendra',
      instagram: 'https://instagram.com/devendra',
    },
  })

  console.log('✅ Contact info created')

  // Create Site Settings
  const siteSettings = await prisma.siteSettings.upsert({
    where: { id: 'settings-1' },
    update: {},
    create: {
      id: 'settings-1',
      siteName: 'Devendra Dhurvey - Portfolio',
      siteDescription:
        'Web Developer, Robotics Enthusiast, and Python Developer passionate about creating technology for social good.',
      siteKeywords: [
        'web developer',
        'robotics',
        'python developer',
        'portfolio',
        'devendra dhurvey',
      ],
      metaTitle: 'Devendra Dhurvey - Web Developer & Robotics Enthusiast',
      metaDescription:
        'Explore the portfolio of Devendra Dhurvey, an 18-year-old web developer and robotics enthusiast from India, passionate about building technology for social impact.',
      theme: 'system',
    },
  })

  console.log('✅ Site settings created')

  console.log('🎉 Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
