'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  User,
  Briefcase,
  FolderKanban,
  FileText,
  MessageSquare,
  DollarSign,
  Mail,
  Settings,
  BarChart3,
  Award,
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
  { icon: User, label: 'Hero Section', href: '/admin/hero' },
  { icon: User, label: 'About', href: '/admin/about' },
  { icon: Briefcase, label: 'Services', href: '/admin/services' },
  { icon: Award, label: 'Skills', href: '/admin/skills' },
  { icon: FolderKanban, label: 'Projects', href: '/admin/projects' },
  { icon: FileText, label: 'Blog Posts', href: '/admin/blog' },
  { icon: MessageSquare, label: 'Testimonials', href: '/admin/testimonials' },
  { icon: DollarSign, label: 'Pricing', href: '/admin/pricing' },
  { icon: BarChart3, label: 'Stats', href: '/admin/stats' },
  { icon: Mail, label: 'Contact Messages', href: '/admin/contacts' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 overflow-y-auto">
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg" />
          <span className="text-xl font-bold">Portfolio</span>
        </Link>
      </div>

      <nav className="px-4 pb-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors',
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
