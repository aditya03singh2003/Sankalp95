'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Play, Clock, BookOpen, Search, Filter, CheckCircle, PlayCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English']

const lectures = [
  {
    id: 1,
    title: 'Quadratic Equations - Complete Chapter',
    subject: 'Mathematics',
    teacher: 'Dr. Amit Kumar',
    duration: '2 hr 15 min',
    videos: 8,
    completed: 6,
    thumbnail: '/placeholder.svg',
  },
  {
    id: 2,
    title: 'Laws of Motion - Newton\'s Laws',
    subject: 'Physics',
    teacher: 'Mrs. Priya Singh',
    duration: '1 hr 45 min',
    videos: 6,
    completed: 6,
    thumbnail: '/placeholder.svg',
  },
  {
    id: 3,
    title: 'Periodic Table & Elements',
    subject: 'Chemistry',
    teacher: 'Mr. Rajesh Verma',
    duration: '2 hr 30 min',
    videos: 10,
    completed: 4,
    thumbnail: '/placeholder.svg',
  },
  {
    id: 4,
    title: 'Trigonometry Basics',
    subject: 'Mathematics',
    teacher: 'Dr. Amit Kumar',
    duration: '1 hr 50 min',
    videos: 7,
    completed: 2,
    thumbnail: '/placeholder.svg',
  },
  {
    id: 5,
    title: 'Work, Energy and Power',
    subject: 'Physics',
    teacher: 'Mrs. Priya Singh',
    duration: '2 hr',
    videos: 8,
    completed: 0,
    thumbnail: '/placeholder.svg',
  },
  {
    id: 6,
    title: 'Chemical Bonding',
    subject: 'Chemistry',
    teacher: 'Mr. Rajesh Verma',
    duration: '1 hr 40 min',
    videos: 6,
    completed: 0,
    thumbnail: '/placeholder.svg',
  },
]

const recentlyWatched = [
  { id: 1, title: 'Quadratic Formula Derivation', subject: 'Mathematics', progress: 75, duration: '18 min' },
  { id: 2, title: 'Newton\'s Third Law Examples', subject: 'Physics', progress: 100, duration: '22 min' },
  { id: 3, title: 'Electron Configuration', subject: 'Chemistry', progress: 45, duration: '25 min' },
]

export default function StudentLecturesPage() {
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLectures = lectures.filter(lecture => {
    const matchesSubject = selectedSubject === 'All' || lecture.subject === selectedSubject
    const matchesSearch = lecture.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lecture.subject.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSubject && matchesSearch
  })

  const totalLectures = lectures.length
  const completedLectures = lectures.filter(l => l.completed === l.videos).length
  const inProgressLectures = lectures.filter(l => l.completed > 0 && l.completed < l.videos).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Lectures</h1>
          <p className="text-muted-foreground">Watch recorded lectures and study materials</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{totalLectures}</p>
            <p className="text-sm text-muted-foreground">Total Courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{completedLectures}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">{inProgressLectures}</p>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
      </div>

      {/* Continue Watching */}
      {recentlyWatched.some(r => r.progress < 100) && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5" />
              Continue Watching
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentlyWatched.filter(r => r.progress < 100).map(video => (
                <div key={video.id} className="p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Play className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{video.title}</p>
                      <p className="text-xs text-muted-foreground">{video.subject}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span>{video.progress}% complete</span>
                      <span>{video.duration}</span>
                    </div>
                    <Progress value={video.progress} className="h-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search lectures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            {subjects.map(sub => (
              <SelectItem key={sub} value={sub}>{sub}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Lectures Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLectures.map(lecture => {
          const progress = Math.round((lecture.completed / lecture.videos) * 100)
          const isCompleted = progress === 100
          
          return (
            <Card key={lecture.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-primary ml-1" />
                  </div>
                </div>
                {isCompleted && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-500">
                      <CheckCircle className="h-3 w-3 mr-1" /> Completed
                    </Badge>
                  </div>
                )}
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary">{lecture.videos} videos</Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <Badge variant="outline" className="mb-2">{lecture.subject}</Badge>
                <h3 className="font-semibold line-clamp-2">{lecture.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{lecture.teacher}</p>
                <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" /> {lecture.duration}
                  </span>
                  <span>{lecture.completed}/{lecture.videos} watched</span>
                </div>
                <div className="mt-3">
                  <Progress value={progress} className="h-1.5" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredLectures.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No lectures found matching your criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
