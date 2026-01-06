'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, Clock, Users, Video, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const schedule = {
  Monday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', class: 'Class 10 - A', students: 25, type: 'lecture' },
    { time: '5:30 PM - 6:30 PM', subject: 'Mathematics', class: 'Class 11 - PCM', students: 30, type: 'lecture' },
  ],
  Tuesday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', class: 'Class 9 - A', students: 28, type: 'lecture' },
    { time: '5:00 PM - 6:00 PM', subject: 'Mathematics', class: 'Class 10 - B', students: 22, type: 'doubt' },
  ],
  Wednesday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', class: 'Class 12 - PCM', students: 20, type: 'lecture' },
    { time: '5:30 PM - 6:30 PM', subject: 'Mathematics', class: 'Class 10 - A', students: 25, type: 'lecture' },
  ],
  Thursday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', class: 'Class 11 - PCM', students: 30, type: 'lecture' },
    { time: '5:00 PM - 6:30 PM', subject: 'Mathematics', class: 'Class 12 - PCM', students: 20, type: 'test' },
  ],
  Friday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', class: 'Class 9 - B', students: 26, type: 'lecture' },
    { time: '5:30 PM - 6:30 PM', subject: 'Mathematics', class: 'Class 10 - A', students: 25, type: 'lecture' },
  ],
  Saturday: [
    { time: '10:00 AM - 12:00 PM', subject: 'Weekly Test', class: 'All Classes', students: 85, type: 'test' },
    { time: '2:00 PM - 4:00 PM', subject: 'Doubt Session', class: 'All Classes', students: 40, type: 'doubt' },
  ],
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'lecture': return 'bg-blue-500'
    case 'test': return 'bg-red-500'
    case 'doubt': return 'bg-green-500'
    default: return 'bg-gray-500'
  }
}

export default function TeacherSchedulePage() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const [selectedDay, setSelectedDay] = useState(today === 'Sunday' ? 'Monday' : today)

  const totalClasses = Object.values(schedule).flat().length
  const totalStudents = Object.values(schedule).flat().reduce((sum, c) => sum + c.students, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Schedule</h1>
          <p className="text-muted-foreground">Your weekly teaching schedule</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" /> Add Class
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalClasses}</p>
              <p className="text-sm text-muted-foreground">Weekly Classes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalStudents}</p>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Video className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {(schedule as any)[today]?.length || 0}
              </p>
              <p className="text-sm text-muted-foreground">Today's Classes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">Hours/Week</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Classes */}
      {today !== 'Sunday' && (schedule as any)[today]?.length > 0 && (
        <Card className="border-primary">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Today's Classes
            </CardTitle>
            <CardDescription>{today}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-3">
              {(schedule as any)[today]?.map((cls: any, i: number) => (
                <div key={i} className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={getTypeColor(cls.type)}>{cls.type}</Badge>
                    <span className="text-sm text-muted-foreground">{cls.time}</span>
                  </div>
                  <h3 className="font-semibold">{cls.subject}</h3>
                  <p className="text-sm text-muted-foreground">{cls.class}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" /> {cls.students} students
                  </div>
                  <Button size="sm" className="w-full mt-3">
                    <Video className="h-4 w-4 mr-2" /> Start Class
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weekly Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
          <CardDescription>View your classes for each day</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedDay} onValueChange={setSelectedDay}>
            <TabsList className="grid grid-cols-3 sm:grid-cols-6 mb-6">
              {weekDays.map(day => (
                <TabsTrigger 
                  key={day} 
                  value={day}
                  className={cn(day === today && 'border-2 border-primary')}
                >
                  {day.slice(0, 3)}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {weekDays.map(day => (
              <TabsContent key={day} value={day} className="space-y-3">
                <h3 className="font-semibold text-lg mb-4">{day}</h3>
                {(schedule as any)[day]?.length > 0 ? (
                  <div className="space-y-3">
                    {(schedule as any)[day].map((cls: any, i: number) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Video className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{cls.subject}</h4>
                            <Badge variant="outline" className="text-xs">{cls.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{cls.class}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" /> {cls.students} students
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{cls.time.split(' - ')[0]}</p>
                          <p className="text-sm text-muted-foreground">{cls.time.split(' - ')[1]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No classes scheduled</p>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
