'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Users, GraduationCap, Calendar, CreditCard, Mail, FileText,
  TrendingUp, Clock, ArrowRight, Loader2, AlertTriangle,
} from 'lucide-react'

const quickActions = [
  { name: 'Students', href: '/admin/students', icon: Users, color: 'bg-blue-500' },
  { name: 'Teachers', href: '/admin/teachers', icon: GraduationCap, color: 'bg-purple-500' },
  { name: 'Attendance', href: '/admin/attendance', icon: Calendar, color: 'bg-green-500' },
  { name: 'Payments', href: '/admin/payments', icon: CreditCard, color: 'bg-amber-500' },
  { name: 'Schedule', href: '/admin/schedule', icon: Calendar, color: 'bg-pink-500' },
  { name: 'Reports', href: '/admin/reports', icon: FileText, color: 'bg-indigo-500' },
]

const recentActivities = [
  { activity: 'New student registered', details: 'Ananya Sharma - Class 10', time: '10 min ago' },
  { activity: 'Attendance updated', details: 'Class 8 - Mathematics', time: '30 min ago' },
  { activity: 'Payment received', details: 'Rahul Verma - ₹4,999', time: '1 hour ago' },
  { activity: 'New lecture uploaded', details: 'Physics - Laws of Motion', time: '2 hours ago' },
]

export default function AdminDashboardPage() {
  const { data: session } = useSession()
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    classesToday: 0,
    revenueThisMonth: '₹0',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/stats')
        if (response.ok) {
          const data = await response.json()
          setStats(data)
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: '+12%' },
    { label: 'Total Teachers', value: stats.totalTeachers, icon: GraduationCap, color: 'text-purple-500', bg: 'bg-purple-500/10', trend: '+2' },
    { label: 'Classes Today', value: stats.classesToday, icon: Calendar, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Revenue', value: stats.revenueThisMonth, icon: CreditCard, color: 'text-amber-500', bg: 'bg-amber-500/10', trend: '+15%' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, {session?.user?.name}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/email">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm">
              <Mail className="mr-1.5 h-4 w-4" />
              <span className="hidden sm:inline">Send</span> Notifications
            </Button>
          </Link>
          <Link href="/admin/reports">
            <Button size="sm" className="text-xs sm:text-sm">
              <FileText className="mr-1.5 h-4 w-4" />
              Reports
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between">
                <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                </div>
                {stat.trend && (
                  <Badge variant="secondary" className="text-xs text-green-600">
                    <TrendingUp className="h-3 w-3 mr-0.5" />
                    {stat.trend}
                  </Badge>
                )}
              </div>
              <div className="mt-3">
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <p className="text-lg sm:text-2xl font-bold">{stat.value}</p>
                )}
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Quick Actions</CardTitle>
          <CardDescription>Manage your coaching center</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((action) => (
              <Link key={action.name} href={action.href}>
                <div className="flex flex-col items-center justify-center p-4 rounded-lg border bg-card hover:bg-muted/50 transition-all hover:shadow-md cursor-pointer h-full">
                  <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg ${action.color} flex items-center justify-center mb-2`}>
                    <action.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-center">{action.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Recent Activity</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs">
              View All <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-center gap-3 sm:gap-4 p-3 rounded-lg border">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{activity.activity}</p>
                  <p className="text-xs text-muted-foreground truncate">{activity.details}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
