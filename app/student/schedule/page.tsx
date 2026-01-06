'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, Clock, BookOpen, User, Video, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const schedule = {
  Monday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', teacher: 'Dr. Amit Kumar', type: 'lecture' },
    { time: '5:00 PM - 6:00 PM', subject: 'Physics', teacher: 'Mrs. Priya Singh', type: 'lecture' },
  ],
  Tuesday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Chemistry', teacher: 'Mr. Rajesh Verma', type: 'lecture' },
    { time: '5:00 PM - 6:00 PM', subject: 'Mathematics', teacher: 'Dr. Amit Kumar', type: 'doubt' },
  ],
  Wednesday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Physics', teacher: 'Mrs. Priya Singh', type: 'lecture' },
    { time: '5:00 PM - 6:00 PM', subject: 'Chemistry', teacher: 'Mr. Rajesh Verma', type: 'lecture' },
  ],
  Thursday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Mathematics', teacher: 'Dr. Amit Kumar', type: 'lecture' },
    { time: '5:00 PM - 6:30 PM', subject: 'Physics', teacher: 'Mrs. Priya Singh', type: 'test' },
  ],
  Friday: [
    { time: '4:00 PM - 5:00 PM', subject: 'Chemistry', teacher: 'Mr. Rajesh Verma', type: 'lecture' },
    { time: '5:00 PM - 6:00 PM', subject: 'Mathematics', teacher: 'Dr. Amit Kumar', type: 'lecture' },
  ],
  Saturday: [
    { time: '10:00 AM - 12:00 PM', subject: 'Weekly Test', teacher: 'All Subjects', type: 'test' },
    { time: '2:00 PM - 4:00 PM', subject: 'Doubt Session', teacher: 'All Teachers', type: 'doubt' },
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

const getSubjectColor = (subject: string) => {
  const colors: Record<string, string> = {
    'Mathematics': 'bg-blue-500/10 text-blue-600 border-blue-200',
    'Physics': 'bg-purple-500/10 text-purple-600 border-purple-200',
    'Chemistry': 'bg-green-500/10 text-green-600 border-green-200',
    'Biology': 'bg-orange-500/10 text-orange-600 border-orange-200',
    'English': 'bg-pink-500/10 text-pink-600 border-pink-200',
  }
  return colors[subject] || 'bg-gray-500/10 text-gray-600 border-gray-200'
}

export default function StudentSchedulePage() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const [selectedDay, setSelectedDay] = useState(today === 'Sunday' ? 'Monday' : today)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Class Schedule</h1>
          <p className="text-muted-foreground">Your weekly class timetable</p>
        </div>
        <Badge variant="outline" className="w-fit">
          <Calendar className="h-4 w-4 mr-2" />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
        </Badge>
      </div>

      {/* Today's Classes */}
      {today !== 'Sunday' && (
        <Card className="border-primary">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Today's Classes
            </CardTitle>
            <CardDescription>{today}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(schedule as any)[today]?.map((cls: any, i: number) => (
                <div key={i} className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={getTypeColor(cls.type)}>{cls.type}</Badge>
                    <span className="text-sm text-muted-foreground">{cls.time}</span>
                  </div>
                  <h3 className="font-semibold">{cls.subject}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <User className="h-3 w-3" /> {cls.teacher}
                  </p>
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
                        <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center", getSubjectColor(cls.subject))}>
                          <BookOpen className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{cls.subject}</h4>
                            <Badge variant="outline" className="text-xs">{cls.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{cls.teacher}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{cls.time.split(' - ')[0]}</p>
                          <p className="text-sm text-muted-foreground">{cls.time.split(' - ')[1]}</p>
                        </div>
                        {cls.type === 'lecture' && (
                          <Button size="sm" variant="outline">
                            <Video className="h-4 w-4 mr-1" /> Join
                          </Button>
                        )}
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

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              <span className="text-sm">Lecture</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <span className="text-sm">Test</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-sm">Doubt Session</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
