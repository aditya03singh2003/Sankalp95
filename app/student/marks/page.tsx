'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, TrendingUp, Award, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MarksRecord {
  _id: string
  subject: string
  testName: string
  marks: number
  totalMarks: number
  date: string
}

interface MarksStats {
  totalMarks: number
  totalPossible: number
  overallPercentage: number
  totalTests: number
}

export default function StudentMarksPage() {
  const [marks, setMarks] = useState<MarksRecord[]>([])
  const [bySubject, setBySubject] = useState<Record<string, MarksRecord[]>>({})
  const [stats, setStats] = useState<MarksStats>({ totalMarks: 0, totalPossible: 0, overallPercentage: 0, totalTests: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedSubject, setSelectedSubject] = useState<string>('all')

  useEffect(() => {
    fetchMarks()
  }, [selectedSubject])

  const fetchMarks = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedSubject !== 'all') params.append('subject', selectedSubject)
      
      const res = await fetch(`/api/student/marks?${params}`)
      const data = await res.json()
      
      if (data.success) {
        setMarks(data.marks)
        setBySubject(data.bySubject)
        setStats(data.stats)
      }
    } catch (error) {
      console.error('Error fetching marks:', error)
    } finally {
      setLoading(false)
    }
  }

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600' }
    if (percentage >= 80) return { grade: 'A', color: 'text-green-500' }
    if (percentage >= 70) return { grade: 'B+', color: 'text-blue-600' }
    if (percentage >= 60) return { grade: 'B', color: 'text-blue-500' }
    if (percentage >= 50) return { grade: 'C', color: 'text-amber-500' }
    return { grade: 'D', color: 'text-red-500' }
  }

  const subjects = Object.keys(bySubject)

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.overallPercentage}%</p>
                <p className="text-sm text-muted-foreground">Overall</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className={cn("text-2xl font-bold", getGrade(stats.overallPercentage).color)}>
                  {getGrade(stats.overallPercentage).grade}
                </p>
                <p className="text-sm text-muted-foreground">Grade</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalTests}</p>
                <p className="text-sm text-muted-foreground">Tests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Target className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalMarks}/{stats.totalPossible}</p>
                <p className="text-sm text-muted-foreground">Total Marks</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Performance</CardTitle>
          <CardDescription>Your performance across all subjects</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {subjects.map(subject => {
                const subjectMarks = bySubject[subject]
                const total = subjectMarks.reduce((sum, m) => sum + m.marks, 0)
                const possible = subjectMarks.reduce((sum, m) => sum + m.totalMarks, 0)
                const percentage = possible > 0 ? Math.round((total / possible) * 100) : 0
                const { grade, color } = getGrade(percentage)

                return (
                  <div key={subject} className="p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{subject}</p>
                          <p className="text-sm text-muted-foreground">{subjectMarks.length} tests</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={cn("text-xl font-bold", color)}>{percentage}%</p>
                        <Badge variant="outline">{grade}</Badge>
                      </div>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>Scored: {total}</span>
                      <span>Total: {possible}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test-wise Details */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Test Results</CardTitle>
              <CardDescription>Detailed marks for each test</CardDescription>
            </div>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map(sub => (
                  <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unit">Unit Tests</TabsTrigger>
              <TabsTrigger value="mid">Mid Term</TabsTrigger>
              <TabsTrigger value="final">Finals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-3">
              {marks.map((mark) => {
                const percentage = Math.round((mark.marks / mark.totalMarks) * 100)
                const { grade, color } = getGrade(percentage)
                
                return (
                  <div key={mark._id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-10 w-10 rounded-lg flex items-center justify-center font-bold text-white",
                        percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-blue-500' : percentage >= 40 ? 'bg-amber-500' : 'bg-red-500'
                      )}>
                        {grade}
                      </div>
                      <div>
                        <p className="font-medium">{mark.testName}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{mark.subject}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(mark.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn("text-lg font-bold", color)}>{mark.marks}/{mark.totalMarks}</p>
                      <p className="text-sm text-muted-foreground">{percentage}%</p>
                    </div>
                  </div>
                )
              })}
            </TabsContent>
            
            <TabsContent value="unit" className="space-y-3">
              {marks.filter(m => m.testName.toLowerCase().includes('unit')).map((mark) => {
                const percentage = Math.round((mark.marks / mark.totalMarks) * 100)
                const { grade, color } = getGrade(percentage)
                
                return (
                  <div key={mark._id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">{mark.testName}</p>
                      <Badge variant="outline" className="text-xs">{mark.subject}</Badge>
                    </div>
                    <p className={cn("text-lg font-bold", color)}>{mark.marks}/{mark.totalMarks}</p>
                  </div>
                )
              })}
            </TabsContent>
            
            <TabsContent value="mid" className="space-y-3">
              {marks.filter(m => m.testName.toLowerCase().includes('mid')).map((mark) => {
                const percentage = Math.round((mark.marks / mark.totalMarks) * 100)
                const { color } = getGrade(percentage)
                
                return (
                  <div key={mark._id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">{mark.testName}</p>
                      <Badge variant="outline" className="text-xs">{mark.subject}</Badge>
                    </div>
                    <p className={cn("text-lg font-bold", color)}>{mark.marks}/{mark.totalMarks}</p>
                  </div>
                )
              })}
            </TabsContent>
            
            <TabsContent value="final" className="space-y-3">
              {marks.filter(m => m.testName.toLowerCase().includes('board') || m.testName.toLowerCase().includes('final')).map((mark) => {
                const percentage = Math.round((mark.marks / mark.totalMarks) * 100)
                const { color } = getGrade(percentage)
                
                return (
                  <div key={mark._id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">{mark.testName}</p>
                      <Badge variant="outline" className="text-xs">{mark.subject}</Badge>
                    </div>
                    <p className={cn("text-lg font-bold", color)}>{mark.marks}/{mark.totalMarks}</p>
                  </div>
                )
              })}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
