'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { BookOpen, Save, Loader2, Plus, Users } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface ClassInfo {
  _id: string
  name: string
  section: string
  subjects: string[]
}

interface Student {
  _id: string
  userName: string
  rollNumber: number
  admissionNo: string
}

export default function TeacherMarksPage() {
  const [classes, setClasses] = useState<ClassInfo[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [testName, setTestName] = useState('')
  const [totalMarks, setTotalMarks] = useState('100')
  const [marksMap, setMarksMap] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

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
        // Reset marks map
        setMarksMap({})
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarksChange = (studentId: string, marks: string) => {
    const numMarks = parseInt(marks)
    if (marks === '' || (numMarks >= 0 && numMarks <= parseInt(totalMarks))) {
      setMarksMap(prev => ({ ...prev, [studentId]: marks }))
    }
  }

  const saveMarks = async () => {
    if (!testName || !selectedSubject) {
      toast({ title: 'Error', description: 'Please fill in test name and subject', variant: 'destructive' })
      return
    }

    const marksToSave = Object.entries(marksMap)
      .filter(([_, marks]) => marks !== '')
      .map(([studentId, marks]) => ({
        studentId,
        marks: parseInt(marks),
      }))

    if (marksToSave.length === 0) {
      toast({ title: 'Error', description: 'Please enter marks for at least one student', variant: 'destructive' })
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/teacher/marks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: selectedClass,
          subject: selectedSubject,
          testName,
          totalMarks: parseInt(totalMarks),
          marks: marksToSave,
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast({ title: 'Success', description: `Marks saved for ${marksToSave.length} students` })
        setMarksMap({})
        setTestName('')
      } else {
        toast({ title: 'Error', description: data.error, variant: 'destructive' })
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save marks', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const selectedClassInfo = classes.find(c => c._id === selectedClass)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Enter Marks</h1>
        <p className="text-muted-foreground">Add test/exam marks for students</p>
      </div>

      {/* Test Details */}
      <Card>
        <CardHeader>
          <CardTitle>Test Details</CardTitle>
          <CardDescription>Enter the test information</CardDescription>
        </CardHeader>
        <CardContent>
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
              <Select value={selectedSubject} onValueChange={setSelectedSubject} disabled={!selectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {selectedClassInfo?.subjects?.map(sub => (
                    <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Test Name</Label>
              <Input
                placeholder="e.g., Unit Test 1"
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Total Marks</Label>
              <Input
                type="number"
                placeholder="100"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
                min="1"
                max="200"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Students</CardTitle>
              <CardDescription>
                {selectedClassInfo ? `${selectedClassInfo.name} - ${selectedClassInfo.section}` : 'Select a class'}
              </CardDescription>
            </div>
            {students.length > 0 && (
              <Button onClick={saveMarks} disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save Marks
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {!selectedClass ? (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select a class to view students</p>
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
              {/* Header */}
              <div className="hidden sm:grid grid-cols-12 gap-4 p-3 bg-muted rounded-lg font-medium text-sm">
                <div className="col-span-1">#</div>
                <div className="col-span-5">Student</div>
                <div className="col-span-3">Roll No</div>
                <div className="col-span-3">Marks (out of {totalMarks})</div>
              </div>
              
              {students.map((student, index) => (
                <div
                  key={student._id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-3 rounded-lg border items-center"
                >
                  <div className="hidden sm:block col-span-1 text-muted-foreground">
                    {index + 1}
                  </div>
                  <div className="col-span-1 sm:col-span-5 flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {student.userName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{student.userName}</p>
                      <p className="text-xs text-muted-foreground">{student.admissionNo}</p>
                    </div>
                  </div>
                  <div className="col-span-1 sm:col-span-3">
                    <span className="sm:hidden text-muted-foreground mr-2">Roll:</span>
                    <Badge variant="outline">{student.rollNumber}</Badge>
                  </div>
                  <div className="col-span-1 sm:col-span-3">
                    <Input
                      type="number"
                      placeholder="Enter marks"
                      value={marksMap[student._id] || ''}
                      onChange={(e) => handleMarksChange(student._id, e.target.value)}
                      min="0"
                      max={totalMarks}
                      className="w-full sm:w-32"
                    />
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
