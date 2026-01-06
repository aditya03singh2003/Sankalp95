'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  BookOpen, Calendar, Users, Video, FileText, Clock, ArrowRight,
  CheckCircle, AlertCircle, TrendingUp,
} from 'lucide-react'

const todayClasses = [
  { id: 1, subject: 'Mathematics', topic: 'Quadratic Equations', time: '4:00 PM', class: 'Class 10', students: 25 },
  { id: 2, subject: 'Physics', topic: 'Laws of Motion', time: '5:30 PM', class: 'Class 11', students: 30 },
]

const studentPerformance = [
  { class: 'Class 10', subject: 'Mathematics', avgScore: 78, attendance: 92 },
  { class: 'Class 11', subject: 'Physics', avgScore: 82, attendance: 88 },
  { class: 'Class 12', subject: 'Physics', avgScore: 75, attendance: 90 },
]

const pendingTasks = [
  { task: 'Grade Physics assignments', deadline: 'Today', priority: 'high' },
  { task: 'Prepare test for Class 12', deadline: 'Tomorrow', priority: 'medium' },
  { task: 'Upload lecture notes', deadline: 'This week', priority: 'low' },
]

export default function TeacherDashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Good afternoon, {session?.user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-white/90 text-sm sm:text-base mt-1">You have {todayClasses.length} classes scheduled today</p>
          </div>
          <div className="flex gap-2">
            <Link href="/teacher/schedule">
              <Button size="sm" variant="secondary" className="text-xs sm:text-sm">
                <Calendar className="mr-1.5 h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <Link href="/teacher/live-classes">
              <Button size="sm" className="bg-white text-purple-600 hover:bg-white/90 text-xs sm:text-sm">
                <Video className="mr-1.5 h-4 w-4" />
                Start Class
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: "Today's Classes", value: todayClasses.length, icon: Video, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Total Students', value: '85', icon: Users, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Upcoming Exams', value: '3', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Pending Tasks', value: pendingTasks.length, icon: FileText, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg ${stat.bg} flex items-center justify-center shrink-0`}>
                  <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-lg sm:text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Today's Classes</CardTitle>
              <Link href="/teacher/schedule">
                <Button variant="ghost" size="sm" className="text-xs">
                  View All <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="flex items-center gap-3 sm:gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm sm:text-base truncate">{cls.subject}: {cls.topic}</p>
                  <p className="text-xs text-muted-foreground">{cls.class} • {cls.time}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{cls.students} students</span>
                  </div>
                </div>
                <Button size="sm" className="shrink-0 text-xs sm:text-sm">Start</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Pending Tasks</CardTitle>
            <CardDescription>Tasks requiring your attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingTasks.map((task, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg border">
                <div className={`h-2 w-2 rounded-full shrink-0 ${
                  task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{task.task}</p>
                  <p className="text-xs text-muted-foreground">Due: {task.deadline}</p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0 text-xs">Complete</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Student Performance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Student Performance</CardTitle>
          <CardDescription>Average scores and attendance by class</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {studentPerformance.map((perf, i) => (
              <div key={i} className="p-3 sm:p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-medium text-sm sm:text-base">{perf.class} - {perf.subject}</p>
                  </div>
                  <Badge variant={perf.avgScore >= 80 ? 'default' : 'secondary'}>
                    {perf.avgScore}% avg
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Average Score</span>
                      <span>{perf.avgScore}%</span>
                    </div>
                    <Progress value={perf.avgScore} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Attendance</span>
                      <span>{perf.attendance}%</span>
                    </div>
                    <Progress value={perf.attendance} className="h-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
