'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  BookOpen, Calendar, CreditCard, Users, Video, Clock, ArrowRight,
  TrendingUp, CheckCircle, AlertCircle,
} from 'lucide-react'

const upcomingClasses = [
  { id: 1, subject: 'Mathematics', topic: 'Quadratic Equations', time: '4:00 PM', teacher: 'Dr. Amit Kumar', status: 'live' },
  { id: 2, subject: 'Physics', topic: 'Laws of Motion', time: '5:30 PM', teacher: 'Mrs. Priya Singh', status: 'upcoming' },
  { id: 3, subject: 'Chemistry', topic: 'Periodic Table', time: 'Tomorrow', teacher: 'Mr. Rajesh', status: 'scheduled' },
]

const subjectProgress = [
  { subject: 'Mathematics', progress: 78, color: 'bg-blue-500' },
  { subject: 'Physics', progress: 65, color: 'bg-purple-500' },
  { subject: 'Chemistry', progress: 82, color: 'bg-green-500' },
  { subject: 'Biology', progress: 70, color: 'bg-orange-500' },
]

const recentActivity = [
  { action: 'Completed Quiz', subject: 'Mathematics', score: '18/20', time: '2 hours ago' },
  { action: 'Watched Lecture', subject: 'Physics', duration: '45 min', time: 'Yesterday' },
  { action: 'Submitted Assignment', subject: 'Chemistry', score: '9/10', time: '2 days ago' },
]

export default function StudentDashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Welcome back, {session?.user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-white/90 text-sm sm:text-base mt-1">Ready to continue your learning journey?</p>
          </div>
          <div className="flex gap-2">
            <Link href="/student/schedule">
              <Button size="sm" variant="secondary" className="text-xs sm:text-sm">
                <Calendar className="mr-1.5 h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <Link href="/student/live-classes">
              <Button size="sm" className="bg-white text-amber-600 hover:bg-white/90 text-xs sm:text-sm">
                <Video className="mr-1.5 h-4 w-4" />
                Join Class
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Upcoming Classes', value: '3', icon: Video, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Attendance', value: '92%', icon: Users, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Completed', value: '24/30', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Payment', value: 'Paid', icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg ${stat.bg} flex items-center justify-center shrink-0`}>
                  <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-lg sm:text-2xl font-bold truncate">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Classes */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Upcoming Classes</CardTitle>
              <Link href="/student/schedule">
                <Button variant="ghost" size="sm" className="text-xs">
                  View All <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex items-center gap-3 sm:gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-medium text-sm sm:text-base truncate">{cls.subject}</p>
                    {cls.status === 'live' && (
                      <Badge className="bg-red-500 text-white text-xs animate-pulse">LIVE</Badge>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{cls.topic}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{cls.time} • {cls.teacher}</p>
                </div>
                <Button size="sm" className="shrink-0 text-xs sm:text-sm">
                  {cls.status === 'live' ? 'Join Now' : 'Details'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Subject Progress */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Subject Progress</CardTitle>
            <CardDescription>Your learning progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjectProgress.map((subject) => (
              <div key={subject.subject} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{subject.subject}</span>
                  <span className="text-muted-foreground">{subject.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full ${subject.color} transition-all duration-500`}
                    style={{ width: `${subject.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center gap-3 sm:gap-4">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.subject} • {activity.time}</p>
                </div>
                {activity.score && (
                  <Badge variant="secondary" className="shrink-0 text-xs">{activity.score}</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
