'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Video, Users, Clock, Play, Plus, Calendar, Settings } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const scheduledClasses = [
  {
    id: 1,
    subject: 'Mathematics',
    topic: 'Quadratic Equations - Part 2',
    class: 'Class 10 - A',
    time: '4:00 PM',
    date: 'Today',
    students: 25,
    status: 'upcoming',
  },
  {
    id: 2,
    subject: 'Mathematics',
    topic: 'Trigonometry Introduction',
    class: 'Class 11 - PCM',
    time: '5:30 PM',
    date: 'Today',
    students: 30,
    status: 'scheduled',
  },
  {
    id: 3,
    subject: 'Mathematics',
    topic: 'Calculus Basics',
    class: 'Class 12 - PCM',
    time: '4:00 PM',
    date: 'Tomorrow',
    students: 20,
    status: 'scheduled',
  },
]

const recentClasses = [
  {
    id: 1,
    subject: 'Mathematics',
    topic: 'Quadratic Equations - Part 1',
    class: 'Class 10 - A',
    date: 'Yesterday',
    duration: '58 min',
    students: 23,
    views: 45,
  },
  {
    id: 2,
    subject: 'Mathematics',
    topic: 'Linear Equations',
    class: 'Class 9 - A',
    date: '2 days ago',
    duration: '1 hr 5 min',
    students: 26,
    views: 52,
  },
]

export default function TeacherLiveClassesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Live Classes</h1>
          <p className="text-muted-foreground">Start and manage your live sessions</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" /> Schedule Class
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Schedule New Class</DialogTitle>
              <DialogDescription>Create a new live class session</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Class</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10a">Class 10 - A</SelectItem>
                    <SelectItem value="10b">Class 10 - B</SelectItem>
                    <SelectItem value="11pcm">Class 11 - PCM</SelectItem>
                    <SelectItem value="12pcm">Class 12 - PCM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Topic</Label>
                <Input placeholder="Enter class topic" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input type="time" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description (Optional)</Label>
                <Textarea placeholder="Add class description..." />
              </div>
              <Button className="w-full" onClick={() => setIsDialogOpen(false)}>
                Schedule Class
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Start */}
      <Card className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Start Instant Class</h2>
              <p className="text-white/90 mt-1">Begin a live session right now</p>
            </div>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90">
              <Video className="h-5 w-5 mr-2" /> Go Live Now
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Classes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Scheduled Classes
          </CardTitle>
          <CardDescription>Your upcoming live sessions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {scheduledClasses.map(cls => (
            <div
              key={cls.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{cls.topic}</h3>
                    {cls.status === 'upcoming' && (
                      <Badge className="bg-amber-500">Starting Soon</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{cls.subject} • {cls.class}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {cls.date} at {cls.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" /> {cls.students} students
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button size="sm">
                  <Play className="h-4 w-4 mr-1" /> Start
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Classes */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Classes</CardTitle>
          <CardDescription>Your past live sessions and recordings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentClasses.map(cls => (
              <div
                key={cls.id}
                className="flex items-center justify-between p-4 rounded-lg border"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                    <Video className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium">{cls.topic}</h4>
                    <p className="text-sm text-muted-foreground">{cls.subject} • {cls.class}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{cls.date}</span>
                      <span>{cls.duration}</span>
                      <span>{cls.students} attended</span>
                      <span>{cls.views} views</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View Recording</Button>
                  <Button variant="outline" size="sm">Analytics</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
