'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Video, Clock, User, Calendar, Play, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

const liveClasses = [
  {
    id: 1,
    subject: 'Mathematics',
    topic: 'Quadratic Equations - Part 2',
    teacher: 'Dr. Amit Kumar',
    time: '4:00 PM',
    duration: '1 hour',
    status: 'live',
    students: 28,
  },
  {
    id: 2,
    subject: 'Physics',
    topic: 'Laws of Motion - Numerical Problems',
    teacher: 'Mrs. Priya Singh',
    time: '5:30 PM',
    duration: '1 hour',
    status: 'upcoming',
    students: 0,
  },
]

const upcomingClasses = [
  {
    id: 3,
    subject: 'Chemistry',
    topic: 'Periodic Table - Group Properties',
    teacher: 'Mr. Rajesh Verma',
    date: 'Tomorrow',
    time: '4:00 PM',
    duration: '1 hour',
  },
  {
    id: 4,
    subject: 'Mathematics',
    topic: 'Trigonometry Introduction',
    teacher: 'Dr. Amit Kumar',
    date: 'Tomorrow',
    time: '5:30 PM',
    duration: '1 hour',
  },
  {
    id: 5,
    subject: 'Physics',
    topic: 'Work, Energy and Power',
    teacher: 'Mrs. Priya Singh',
    date: 'Wednesday',
    time: '4:00 PM',
    duration: '1.5 hours',
  },
]

const recentRecordings = [
  {
    id: 1,
    subject: 'Mathematics',
    topic: 'Quadratic Equations - Part 1',
    teacher: 'Dr. Amit Kumar',
    date: 'Yesterday',
    duration: '58 min',
    views: 45,
  },
  {
    id: 2,
    subject: 'Physics',
    topic: 'Newton\'s Laws of Motion',
    teacher: 'Mrs. Priya Singh',
    date: '2 days ago',
    duration: '1 hr 5 min',
    views: 52,
  },
  {
    id: 3,
    subject: 'Chemistry',
    topic: 'Atomic Structure',
    teacher: 'Mr. Rajesh Verma',
    date: '3 days ago',
    duration: '55 min',
    views: 38,
  },
]

export default function StudentLiveClassesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Live Classes</h1>
          <p className="text-muted-foreground">Join live sessions and watch recordings</p>
        </div>
      </div>

      {/* Live Now */}
      {liveClasses.some(c => c.status === 'live') && (
        <Card className="border-red-500 bg-red-50/50 dark:bg-red-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-600">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              Live Now
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {liveClasses.filter(c => c.status === 'live').map(cls => (
              <div
                key={cls.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-white dark:bg-gray-900 border"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-lg bg-red-500 flex items-center justify-center">
                    <Video className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{cls.subject}</h3>
                      <Badge className="bg-red-500 animate-pulse">LIVE</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{cls.topic}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="h-3 w-3" /> {cls.teacher}</span>
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {cls.students} watching</span>
                    </div>
                  </div>
                </div>
                <Button className="bg-red-500 hover:bg-red-600">
                  <Video className="h-4 w-4 mr-2" /> Join Now
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Today's Classes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Classes
          </CardTitle>
          <CardDescription>Classes scheduled for today</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {liveClasses.map(cls => (
            <div
              key={cls.id}
              className={cn(
                "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border",
                cls.status === 'live' && 'border-red-200 bg-red-50/50 dark:bg-red-950/10'
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-12 w-12 rounded-lg flex items-center justify-center",
                  cls.status === 'live' ? 'bg-red-500' : 'bg-primary/10'
                )}>
                  <Video className={cn("h-6 w-6", cls.status === 'live' ? 'text-white' : 'text-primary')} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{cls.subject}</h3>
                    {cls.status === 'live' && <Badge className="bg-red-500">LIVE</Badge>}
                    {cls.status === 'upcoming' && <Badge variant="outline">Upcoming</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{cls.topic}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {cls.teacher} • {cls.time} • {cls.duration}
                  </p>
                </div>
              </div>
              <Button variant={cls.status === 'live' ? 'default' : 'outline'}>
                {cls.status === 'live' ? 'Join Now' : 'Set Reminder'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Classes */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Classes</CardTitle>
          <CardDescription>Classes scheduled for the next few days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingClasses.map(cls => (
              <div
                key={cls.id}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Video className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{cls.subject}: {cls.topic}</p>
                    <p className="text-xs text-muted-foreground">
                      {cls.teacher} • {cls.date} at {cls.time}
                    </p>
                  </div>
                </div>
                <Badge variant="outline">{cls.duration}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Recordings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Recordings</CardTitle>
          <CardDescription>Watch previous class recordings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentRecordings.map(rec => (
              <div
                key={rec.id}
                className="group relative rounded-lg border overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-primary ml-1" />
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium truncate">{rec.topic}</h4>
                  <p className="text-sm text-muted-foreground">{rec.subject} • {rec.teacher}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                    <span>{rec.date}</span>
                    <span>{rec.duration} • {rec.views} views</span>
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
