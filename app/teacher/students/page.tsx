'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Users, Search, TrendingUp, BookOpen, ClipboardCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ClassInfo {
  _id: string
  name: string
  section: string
}

interface StudentWithStats {
  _id: string
  userName: string
  userEmail: string
  rollNumber: number
  admissionNo: string
  feeStatus: string
  stats: {
    attendancePercentage: number
    marksPercentage: number
    totalTests: number
  }
}

export default function TeacherStudentsPage() {
  const [classes, setClasses] = useState<ClassInfo[]>([])
  const [students, setStudents] = useState<StudentWithStats[]>([])
  const [selectedClass, setSelectedClass] = useState<string>('')
  const [classInfo, setClassInfo] = useState<ClassInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchClasses()
  }, [])

  useEffect(() => {
    if (selectedClass) {
      fetchStudents()
    }
  }, [selectedClass])

  const fetchClasses = async () => {
    try {
      const res = await fetch('/api/teacher/students')
      const data = await res.json()
      if (data.success) {
        setClasses(data.classes || [])
        if (data.classes?.length > 0) {
          setSelectedClass(data.classes[0]._id)
        }
      }
    } catch (error) {
      console.error('Error fetching classes:', error)
    }
  }

  const fetchStudents = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/teacher/students?classId=${selectedClass}`)
      const data = await res.json()
      
      if (data.success) {
        setStudents(data.students || [])
        setClassInfo(data.classInfo)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredStudents = students.filter(s =>
    s.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.admissionNo.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const avgAttendance = students.length > 0
    ? Math.round(students.reduce((sum, s) => sum + s.stats.attendancePercentage, 0) / students.length)
    : 0

  const avgMarks = students.length > 0
    ? Math.round(students.reduce((sum, s) => sum + s.stats.marksPercentage, 0) / students.length)
    : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Students</h1>
          <p className="text-muted-foreground">View and manage students in your classes</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Select Class" />
          </SelectTrigger>
          <SelectContent>
            {classes.map(cls => (
              <SelectItem key={cls._id} value={cls._id}>
                {cls.name} - {cls.section}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or admission no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{students.length}</p>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <ClipboardCheck className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{avgAttendance}%</p>
              <p className="text-sm text-muted-foreground">Avg Attendance</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{avgMarks}%</p>
              <p className="text-sm text-muted-foreground">Avg Marks</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{classInfo?.name || '-'}</p>
              <p className="text-sm text-muted-foreground">Section {classInfo?.section || '-'}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student List */}
      <Card>
        <CardHeader>
          <CardTitle>Students</CardTitle>
          <CardDescription>
            {classInfo ? `${classInfo.name} - Section ${classInfo.section}` : 'Select a class to view students'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{searchQuery ? 'No students match your search' : 'No students found'}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStudents.map((student, index) => (
                <div
                  key={student._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {student.userName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{student.userName}</p>
                      <p className="text-sm text-muted-foreground">
                        Roll: {student.rollNumber} • {student.admissionNo}
                      </p>
                      <Badge
                        variant="outline"
                        className={cn(
                          "mt-1",
                          student.feeStatus === 'paid' && 'border-green-500 text-green-600',
                          student.feeStatus === 'unpaid' && 'border-red-500 text-red-600',
                          student.feeStatus === 'partial' && 'border-amber-500 text-amber-600'
                        )}
                      >
                        Fee: {student.feeStatus}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="min-w-[120px]">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Attendance</span>
                        <span className={cn(
                          student.stats.attendancePercentage >= 75 ? 'text-green-600' : 'text-red-600'
                        )}>
                          {student.stats.attendancePercentage}%
                        </span>
                      </div>
                      <Progress 
                        value={student.stats.attendancePercentage} 
                        className={cn(
                          "h-2",
                          student.stats.attendancePercentage < 75 && "[&>div]:bg-red-500"
                        )}
                      />
                    </div>
                    <div className="min-w-[120px]">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Marks</span>
                        <span className={cn(
                          student.stats.marksPercentage >= 60 ? 'text-green-600' : 
                          student.stats.marksPercentage >= 40 ? 'text-amber-600' : 'text-red-600'
                        )}>
                          {student.stats.marksPercentage}%
                        </span>
                      </div>
                      <Progress 
                        value={student.stats.marksPercentage} 
                        className="h-2"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
