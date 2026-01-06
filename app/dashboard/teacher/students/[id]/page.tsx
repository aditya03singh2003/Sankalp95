"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { Loader2, User, Mail, Phone, BookOpen, Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function StudentDetailPage({ params }) {
  const { data: session } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [student, setStudent] = useState(null)
  const [attendance, setAttendance] = useState([])
  const [marks, setMarks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user?.id) {
      fetchStudentData()
    }
  }, [session, params.id])

  const fetchStudentData = async () => {
    try {
      setLoading(true)

      // Fetch student details
      const studentResponse = await fetch(`/api/students/${params.id}`)

      if (!studentResponse.ok) {
        throw new Error("Failed to fetch student data")
      }

      const studentData = await studentResponse.json()
      setStudent(studentData)

      // Fetch attendance data
      const attendanceResponse = await fetch(`/api/students/${params.id}/attendance`)

      if (attendanceResponse.ok) {
        const attendanceData = await attendanceResponse.json()
        setAttendance(attendanceData)
      }

      // Fetch marks data
      const marksResponse = await fetch(`/api/students/${params.id}/marks`)

      if (marksResponse.ok) {
        const marksData = await marksResponse.json()
        setMarks(marksData)
      }
    } catch (error) {
      console.error("Error fetching student data:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch student data",
      })
      router.push("/dashboard/teacher/students")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading student data...</span>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="text-center py-8">
        <h3 className="text-lg font-medium">Student not found</h3>
        <p className="text-sm text-muted-foreground mt-1">The requested student could not be found</p>
        <Button variant="outline" className="mt-4" onClick={() => router.push("/dashboard/teacher/students")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Students
        </Button>
      </div>
    )
  }

  // Calculate attendance statistics
  const totalClasses = attendance.length
  const presentCount = attendance.filter((record) => record.status === "present").length
  const absentCount = attendance.filter((record) => record.status === "absent").length
  const leaveCount = attendance.filter((record) => record.status === "leave").length
  const attendancePercentage = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0

  // Get recent attendance
  const recentAttendance = [...attendance].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => router.push("/dashboard/teacher/students")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-2xl font-bold tracking-tight">Student Profile</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>Personal and contact details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-sankalp-100 flex items-center justify-center mb-4">
                <User className="h-12 w-12 text-sankalp-600" />
              </div>
              <h3 className="text-xl font-bold">{student.name}</h3>
              <p className="text-sm text-muted-foreground">{student.email}</p>
              <div className="mt-2 flex gap-2">
                <Badge variant="outline" className="bg-sankalp-50">
                  {student.class}
                </Badge>
                <Badge variant="outline">Roll: {student.rollNumber || "N/A"}</Badge>
              </div>
              <p className="mt-2 text-sm font-medium">ID: {student.studentId || "Not assigned"}</p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium">Parent Name</span>
                <span className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {student.parentName || "Not provided"}
                </span>
              </div>

              <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium">Parent Contact</span>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {student.parentContact || "Not provided"}
                </span>
              </div>

              <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium">Email</span>
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {student.email}
                </span>
              </div>

              <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium">Subjects</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {student.subjects && student.subjects.length > 0 ? (
                    student.subjects.map((subject, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-xs">No subjects assigned</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Academic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="attendance">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
                <TabsTrigger value="marks">Marks</TabsTrigger>
              </TabsList>

              <TabsContent value="attendance" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 border border-green-100 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-green-600">{attendancePercentage}%</div>
                    <div className="text-sm text-green-700">Attendance Rate</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-blue-600">{presentCount}</div>
                    <div className="text-sm text-blue-700">Present Days</div>
                  </div>
                  <div className="bg-red-50 border border-red-100 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-red-600">{absentCount}</div>
                    <div className="text-sm text-red-700">Absent Days</div>
                  </div>
                </div>

                <h3 className="text-lg font-medium mt-6 mb-2">Recent Attendance</h3>
                {recentAttendance.length > 0 ? (
                  <div className="space-y-2">
                    {recentAttendance.map((record, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              record.status === "present"
                                ? "bg-green-500"
                                : record.status === "absent"
                                  ? "bg-red-500"
                                  : "bg-amber-500"
                            }`}
                          ></div>
                          <div>
                            <div className="font-medium">{record.subject}</div>
                            <div className="text-xs text-muted-foreground">
                              {new Date(record.date).toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant={
                            record.status === "present"
                              ? "success"
                              : record.status === "absent"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 border rounded-lg">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <h3 className="text-lg font-medium">No attendance records</h3>
                    <p className="text-sm text-muted-foreground mt-1">No attendance records found for this student</p>
                  </div>
                )}

                <div className="mt-4">
                  <Link href={`/dashboard/teacher/attendance?class=${student.class}&studentId=${student._id}`}>
                    <Button className="w-full">
                      <Clock className="mr-2 h-4 w-4" />
                      Mark Attendance
                    </Button>
                  </Link>
                </div>
              </TabsContent>

              <TabsContent value="marks" className="space-y-4 mt-4">
                {marks.length > 0 ? (
                  <div className="space-y-4">
                    {marks.map((mark, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">{mark.examName || "Exam"}</h3>
                          <Badge variant="outline">{mark.subject}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Marks Obtained</p>
                            <p className="text-xl font-bold">
                              {mark.marksObtained} / {mark.totalMarks}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Percentage</p>
                            <p className="text-xl font-bold">
                              {Math.round((mark.marksObtained / mark.totalMarks) * 100)}%
                            </p>
                          </div>
                        </div>
                        {mark.remarks && (
                          <div className="mt-2 text-sm">
                            <span className="font-medium">Remarks: </span>
                            {mark.remarks}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 border rounded-lg">
                    <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <h3 className="text-lg font-medium">No marks records</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      No marks have been recorded for this student yet
                    </p>
                  </div>
                )}

                <div className="mt-4">
                  <Link href={`/dashboard/teacher/marks?studentId=${student._id}`}>
                    <Button className="w-full">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Manage Marks
                    </Button>
                  </Link>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
