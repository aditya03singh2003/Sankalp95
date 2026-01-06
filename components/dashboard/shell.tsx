'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import {
  BarChart, BookOpen, Calendar, CreditCard, Home, LogOut, Settings,
  User, Users, Video, Mail, GraduationCap, ClipboardCheck, Menu, X,
  ChevronLeft, ChevronRight, Bell,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ModeToggle } from '@/components/mode-toggle'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

type NavItem = { name: string; href: string; icon: React.ElementType }

const navConfig: Record<string, NavItem[]> = {
  admin: [
    { name: 'Dashboard', href: '/admin/dashboard', icon: Home },
    { name: 'Students', href: '/admin/students', icon: Users },
    { name: 'Teachers', href: '/admin/teachers', icon: GraduationCap },
    { name: 'Attendance', href: '/admin/attendance', icon: ClipboardCheck },
    { name: 'Payments', href: '/admin/payments', icon: CreditCard },
    { name: 'Schedule', href: '/admin/schedule', icon: Calendar },
    { name: 'Reports', href: '/admin/reports', icon: BarChart },
    { name: 'Email', href: '/admin/email', icon: Mail },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ],
  teacher: [
    { name: 'Dashboard', href: '/teacher/dashboard', icon: Home },
    { name: 'My Students', href: '/teacher/students', icon: Users },
    { name: 'Attendance', href: '/teacher/attendance', icon: ClipboardCheck },
    { name: 'Marks', href: '/teacher/marks', icon: BookOpen },
    { name: 'Schedule', href: '/teacher/schedule', icon: Calendar },
    { name: 'Live Classes', href: '/teacher/live-classes', icon: Video },
    { name: 'Profile', href: '/teacher/profile', icon: User },
  ],
  student: [
    { name: 'Dashboard', href: '/student/dashboard', icon: Home },
    { name: 'Live Classes', href: '/student/live-classes', icon: Video },
    { name: 'Lectures', href: '/student/lectures', icon: BookOpen },
    { name: 'Schedule', href: '/student/schedule', icon: Calendar },
    { name: 'Attendance', href: '/student/attendance', icon: ClipboardCheck },
    { name: 'Marks', href: '/student/marks', icon: BarChart },
    { name: 'Payments', href: '/student/payments', icon: CreditCard },
    { name: 'Profile', href: '/student/profile', icon: User },
  ],
}

function SidebarContent({
  navigation,
  pathname,
  isCollapsed,
  onNavigate,
}: {
  navigation: NavItem[]
  pathname: string
  isCollapsed: boolean
  onNavigate?: () => void
}) {
  return (
    <ScrollArea className="flex-1 py-2">
      <nav className="grid gap-1 px-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                isCollapsed && 'justify-center px-2'
              )}
            >
              <item.icon className={cn('h-5 w-5 shrink-0', isCollapsed ? '' : '')} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>
    </ScrollArea>
  )
}

export function DashboardShell({
  children,
  role,
}: {
  children: React.ReactNode
  role: 'admin' | 'teacher' | 'student'
}) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = useSession()

  const navigation = navConfig[role] || navConfig.student

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  // Handle responsive collapse
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLogout = async () => {
    await signOut({ redirect: false })
    router.push('/')
  }

  const currentPage = navigation.find((item) => pathname.startsWith(item.href))?.name || 'Dashboard'

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 hidden lg:flex flex-col bg-background border-r transition-all duration-300',
          isCollapsed ? 'w-[70px]' : 'w-64'
        )}
      >
        {/* Logo */}
        <div className={cn('flex h-16 items-center border-b px-4', isCollapsed && 'justify-center px-2')}>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded-full shrink-0" />
            {!isCollapsed && (
              <span className="font-bold text-lg bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Sankalp95
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <SidebarContent navigation={navigation} pathname={pathname} isCollapsed={isCollapsed} />

        {/* User Section */}
        <div className={cn('border-t p-3', isCollapsed && 'flex flex-col items-center')}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  'w-full justify-start gap-3 px-2 py-6',
                  isCollapsed && 'justify-center px-0'
                )}
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {session?.user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>
                {!isCollapsed && (
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium truncate max-w-[140px]">{session?.user?.name}</span>
                    <span className="text-xs text-muted-foreground capitalize">{role}</span>
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isCollapsed ? 'center' : 'start'} className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem><User className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
              <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Collapse Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn('mt-2 w-full', isCollapsed && 'px-0')}
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            {!isCollapsed && <span className="ml-2">Collapse</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="w-[280px] p-0">
          <div className="flex flex-col h-full">
            <div className="flex h-16 items-center border-b px-4">
              <Link href="/" className="flex items-center gap-2">
                <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded-full" />
                <span className="font-bold text-lg">Sankalp95</span>
              </Link>
            </div>
            <SidebarContent
              navigation={navigation}
              pathname={pathname}
              isCollapsed={false}
              onNavigate={() => setIsMobileOpen(false)}
            />
            <div className="border-t p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {session?.user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{session?.user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{role}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />Log out
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className={cn('flex-1 flex flex-col', isCollapsed ? 'lg:ml-[70px]' : 'lg:ml-64')}>
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-14 sm:h-16 items-center gap-4 border-b bg-background/95 backdrop-blur px-4 sm:px-6">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0"
            onClick={() => setIsMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Page Title */}
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold truncate">{currentPage}</h1>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full" />
            </Button>
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {session?.user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{session?.user?.name}</p>
                    <p className="text-xs text-muted-foreground">{session?.user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
