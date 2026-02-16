# 🚀 Modern Portfolio Platform

A **cutting-edge, production-ready, highly animated** personal portfolio platform built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Prisma**. Features both a stunning public website and a powerful admin dashboard for content management.

---

## ✨ Features

### 🌐 Public Website
- **Hero Section** with animated text reveal and typewriter effects
- **About Section** with personal story and details
- **Services Section** with glassmorphism cards
- **Skills Section** with animated progress bars
- **Projects Section** with filterable grid and project modals
- **Stats Counter** with animated numbers
- **Testimonials** with carousel
- **Contact Form** with validation and email integration
- **Smooth Scrolling** powered by Lenis
- **Dark/Light Theme** toggle
- **Fully Responsive** design

### 🎛️ Admin Dashboard
- **Secure Authentication** with NextAuth.js
- **Dashboard Analytics** with overview stats
- **CRUD Operations** for all content:
  - Hero Section
  - About Section
  - Services
  - Skills
  - Projects
  - Blog Posts
  - Testimonials
  - Pricing Plans
  - Contact Messages
  - Site Settings
- **Media Management** with Cloudinary integration
- **Real-time Updates**
- **Role-based Access Control**

### 🎨 Design & UX
- Modern animations with **Framer Motion** & **GSAP**
- Smooth page transitions
- Micro-interactions
- Skeleton loaders
- Glassmorphism effects
- Custom scrollbar
- Gradient text effects

### 🔒 Security & Performance
- Input validation with **Zod**
- Protected admin routes
- Secure password hashing with **bcryptjs**
- Image optimization with Next.js Image
- Code splitting and lazy loading
- SEO optimized with metadata API

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI + Radix UI
- **Animations**: Framer Motion, GSAP, Lenis
- **Forms**: React Hook Form + Zod
- **State Management**: Zustand
- **Icons**: Lucide React

### Backend
- **API**: Next.js API Routes
- **Authentication**: NextAuth.js v5
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Image Upload**: Cloudinary

### Tools
- **Package Manager**: npm/yarn/pnpm
- **Linting**: ESLint
- **Formatting**: Prettier

---

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Cloudinary account (for image uploads)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio_db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here-generate-with-openssl-rand-base64-32"

# Admin Credentials
ADMIN_EMAIL="admin@devendradhurvey.com"
ADMIN_PASSWORD="your-secure-password"

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Optional: Email Service
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT="587"
EMAIL_FROM="noreply@devendradhurvey.com"

# Site Configuration
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="Devendra Dhurvey - Portfolio"
```

### 4. Generate NextAuth Secret
```bash
openssl rand -base64 32
```
Copy the output to `NEXTAUTH_SECRET` in `.env`

### 5. Database Setup
```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database with initial data
npx tsx prisma/seed.ts
```

### 6. Run Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

Admin Dashboard: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

**Default Admin Credentials:**
- Email: `admin@devendradhurvey.com`
- Password: The one you set in `.env`

---

## 📂 Project Structure

```
portfolio/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding script
├── public/
│   └── images/                # Static images
├── src/
│   ├── app/
│   │   ├── (public)/         # Public pages
│   │   │   └── page.tsx      # Homepage
│   │   ├── admin/            # Admin dashboard
│   │   │   ├── login/        # Login page
│   │   │   └── dashboard/    # Dashboard pages
│   │   ├── api/              # API routes
│   │   │   ├── auth/         # NextAuth routes
│   │   │   ├── contact/      # Contact form
│   │   │   ├── projects/     # Projects API
│   │   │   └── ...           # Other APIs
│   │   ├── globals.css       # Global styles
│   │   └── layout.tsx        # Root layout
│   ├── components/
│   │   ├── ui/               # Shadcn UI components
│   │   ├── admin/            # Admin components
│   │   ├── public/           # Public components
│   │   └── providers/        # Context providers
│   ├── lib/
│   │   ├── prisma.ts         # Prisma client
│   │   ├── auth.ts           # Auth configuration
│   │   └── utils.ts          # Utility functions
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript types
│   └── config/               # Configuration files
├── .env                      # Environment variables
├── .env.example              # Example env file
├── .gitignore               
├── next.config.js            # Next.js config
├── package.json             
├── tailwind.config.ts        # Tailwind config
├── tsconfig.json             # TypeScript config
└── README.md
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables (copy from `.env`)
   - Deploy!

3. **Setup Database**
   - Use [Neon](https://neon.tech) or [Supabase](https://supabase.com) for PostgreSQL
   - Update `DATABASE_URL` in Vercel environment variables
   - Run migrations: `npx prisma db push`

### Environment Variables on Vercel
Add all variables from `.env` to Vercel:
- Dashboard → Settings → Environment Variables
- Add each variable individually

---

## 📖 Usage Guide

### Admin Dashboard

1. **Login**: Navigate to `/admin/login`
2. **Dashboard**: View analytics and stats
3. **Content Management**:
   - Use sidebar to navigate to different sections
   - Create, edit, or delete content
   - Upload images via Cloudinary
   - Preview changes before publishing

### Managing Content

#### Projects
- Add new projects with title, description, images
- Set tech stack tags
- Add live demo and GitHub links
- Mark projects as featured

#### Blog Posts
- Create posts with markdown editor
- Add categories and tags
- Schedule publishing
- Manage comments

#### Testimonials
- Add client testimonials
- Set ratings
- Order display sequence

#### Contact Messages
- View submissions in dashboard
- Mark as read/unread
- Reply to messages

---

## 🎨 Customization

### Colors & Theme
Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  primary: 'your-color',
  secondary: 'your-color',
}
```

### Content
All content is manageable via the admin dashboard. Initial content is seeded from `prisma/seed.ts`.

### Animations
Adjust animation settings in component files using Framer Motion props.

---

## 🔧 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run prisma:studio  # Open Prisma Studio
npm run prisma:push    # Push schema to database
npm run prisma:migrate # Create migration
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is open source and available under the MIT License.

---

## 👤 Author

**Devendra Dhurvey**
- Website: [devendradhurvey.com](https://devendradhurvey.com)
- GitHub: [@devendra-dhurvey](https://github.com/devendra-dhurvey)
- LinkedIn: [Devendra Dhurvey](https://linkedin.com/in/devendra-dhurvey)

---

## 🙏 Acknowledgments

- Next.js Team
- Vercel
- Shadcn/UI
- Framer Motion
- All open-source contributors

---

## 📞 Support

If you need help or have questions:
- Open an issue on GitHub
- Email: devendra@example.com

---

Made with ❤️ by Devendra Dhurvey
