'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Calendar, CheckCircle, XCircle, Clock, Users, Save, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface ClassInfo {
  _id: string
  name: string
  section: string
  subjects: string[]
}

interface StudentWithAttendance {
  _id: string
  userName: string
  userEmail: string
  rollNumber: number
  admissionNo: string
  attendance: { status: string; id: string } | null
}

type AttendanceStatus = 'present' | 'absent' | 'leave'

export default function TeacherAttendancePage() {
  const [classes, setClasses] = useState<ClassInfo[]>([])
  const [students, setStudents] = useState<StudentWithAttendance[]>([])
  const [selectedClass, setSelectedClass] = useState<string>('')
  const [selectedSubject, setSelectedSubject] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0])
  const [classInfo, setClassInfo] = useState<ClassInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>({})
  const { toast } = useToast()

  // Fetch classes on mount
  useEffect(() => {
    fetchClasses()
  }, [])

  // Fetch students when class, subject, or date changes
  useEffect(() => {
    if (selectedClass && selectedSubject && selectedDate) {
      fetchStudents()
    }
  }, [selectedClass, selectedSubject, selectedDate])

  const fetchClasses = async () => {
    try {
      const res = await fetch('/api/teacher/attendance')
      const data = await res.json()
      if (data.success) {
        setClasses(data.classes || [])
      }
    } catch (error) {
      console.error('Error fetching classes:', error)
    }
  }

  const fetchStudents = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        classId: selectedClass,
        date: selectedDate,
        subject: selectedSubject,
      })
      const res = await fetch(`/api/teacher/attendance?${params}`)
      const data = await res.json()
      
      if (data.success) {
        setStudents(data.students || [])
        setClassInfo(data.classInfo)
        
        // Initialize attendance map from existing records
        const map: Record<string, AttendanceStatus> = {}
        data.students?.forEach((s: StudentWithAttendance) => {
          if (s.attendance) {
            map[s._id] = s.attendance.status as AttendanceStatus
          }
        })
        setAttendanceMap(map)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap(prev => ({ ...prev, [studentId]: status }))
  }

  const markAllPresent = () => {
    const map: Record<string, AttendanceStatus> = {}
    students.forEach(s => { map[s._id] = 'present' })
    setAttendanceMap(map)
  }

  const markAllAbsent = () => {
    const map: Record<string, AttendanceStatus> = {}
    students.forEach(s => { map[s._id] = 'absent' })
    setAttendanceMap(map)
  }

  const saveAttendance = async () => {
    if (Object.keys(attendanceMap).length === 0) {
      toast({ title: 'Error', description: 'Please mark attendance for at least one student', variant: 'destructive' })
      return
    }

    setSaving(true)
    try {
      const attendance = Object.entries(attendanceMap).map(([studentId, status]) => ({
        studentId,
        status,
      }))

      const res = await fetch('/api/teacher/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: selectedClass,
          date: selectedDate,
          subject: selectedSubject,
          attendance,
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast({ title: 'Success', description: `Attendance saved for ${data.count} students` })
        fetchStudents() // Refresh to show saved status
      } else {
        toast({ title: 'Error', description: data.error, variant: 'destructive' })
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save attendance', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const presentCount = Object.values(attendanceMap).filter(s => s === 'present').length
  const absentCount = Object.values(attendanceMap).filter(s => s === 'absent').length
  const leaveCount = Object.values(attendanceMap).filter(s => s === 'leave').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Mark Attendance</h1>
          <p className="text-muted-foreground">Select class, subject and date to mark attendance</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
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
            </div>
            
            <div className="space-y-2">
              <Label>Subject</Label>
              <Select 
                value={selectedSubject} 
                onValueChange={setSelectedSubject}
                disabled={!selectedClass}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {classInfo?.subjects?.map(sub => (
                    <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                  )) || classes.find(c => c._id === selectedClass)?.subjects?.map(sub => (
                    <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button 
                className="w-full" 
                onClick={saveAttendance} 
                disabled={saving || students.length === 0}
              >
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save Attendance
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      {students.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{students.length}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{presentCount}</p>
                <p className="text-sm text-muted-foreground">Present</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{absentCount}</p>
                <p className="text-sm text-muted-foreground">Absent</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">{leaveCount}</p>
                <p className="text-sm text-muted-foreground">Leave</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Student List */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>
                {classInfo ? `${classInfo.name} - ${classInfo.section}` : 'Students'}
              </CardTitle>
              <CardDescription>
                {selectedSubject && `${selectedSubject} • `}
                {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </CardDescription>
            </div>
            {students.length > 0 && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={markAllPresent}>
                  <CheckCircle className="h-4 w-4 mr-1" /> All Present
                </Button>
                <Button variant="outline" size="sm" onClick={markAllAbsent}>
                  <XCircle className="h-4 w-4 mr-1" /> All Absent
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {!selectedClass || !selectedSubject ? (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select a class and subject to view students</p>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No students found in this class</p>
            </div>
          ) : (
            <div className="space-y-2">
              {students.map((student, index) => (
                <div
                  key={student._id}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg border transition-colors",
                    attendanceMap[student._id] === 'present' && 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900',
                    attendanceMap[student._id] === 'absent' && 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900',
                    attendanceMap[student._id] === 'leave' && 'bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {student.userName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{student.userName}</p>
                      <p className="text-xs text-muted-foreground">
                        Roll: {student.rollNumber} • {student.admissionNo}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={attendanceMap[student._id] === 'present' ? 'default' : 'outline'}
                      className={cn(
                        attendanceMap[student._id] === 'present' && 'bg-green-500 hover:bg-green-600'
                      )}
                      onClick={() => handleAttendanceChange(student._id, 'present')}
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span className="hidden sm:inline ml-1">P</span>
                    </Button>
                    <Button
                      size="sm"
                      variant={attendanceMap[student._id] === 'absent' ? 'default' : 'outline'}
                      className={cn(
                        attendanceMap[student._id] === 'absent' && 'bg-red-500 hover:bg-red-600'
                      )}
                      onClick={() => handleAttendanceChange(student._id, 'absent')}
                    >
                      <XCircle className="h-4 w-4" />
                      <span className="hidden sm:inline ml-1">A</span>
                    </Button>
                    <Button
                      size="sm"
                      variant={attendanceMap[student._id] === 'leave' ? 'default' : 'outline'}
                      className={cn(
                        attendanceMap[student._id] === 'leave' && 'bg-amber-500 hover:bg-amber-600'
                      )}
                      onClick={() => handleAttendanceChange(student._id, 'leave')}
                    >
                      <Clock className="h-4 w-4" />
                      <span className="hidden sm:inline ml-1">L</span>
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
