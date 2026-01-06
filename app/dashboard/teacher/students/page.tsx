"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Search, Loader2, UserCircle, Mail, Phone, BookOpen } from "lucide-react"
import Link from "next/link"

export default function TeacherStudentsPage() {
  const { data: session } = useSession()
  const { toast } = useToast()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedClass, setSelectedClass] = useState("all")
  const [classes, setClasses] = useState([])

  useEffect(() => {
    if (session?.user?.id) {
      fetchStudents()
      fetchClasses()
    }
  }, [session])

  useEffect(() => {
    filterStudents()
  }, [searchQuery, selectedClass, students])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/teachers/${session.user.id}/students`)

      if (response.ok) {
        const data = await response.json()
        setStudents(data)
        setFilteredStudents(data)
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to fetch students",
        })
      }
    } catch (error) {
      console.error("Error fetching students:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch students",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchClasses = async () => {
    try {
      const response = await fetch(`/api/teachers/${session.user.id}/classes`)

      if (response.ok) {
        const data = await response.json()
        // Extract unique class names
        const uniqueClasses = [...new Set(data.classes.map((c) => c.grade))]
        setClasses(uniqueClasses)
      }
    } catch (error) {
      console.error("Error fetching classes:", error)
    }
  }

  const filterStudents = () => {
    let filtered = [...students]

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (student) =>
          student.name.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          (student.studentId && student.studentId.toLowerCase().includes(query)) ||
          (student.rollNumber && student.rollNumber.toString().includes(query)),
      )
    }

    // Filter by class
    if (selectedClass && selectedClass !== "all") {
      filtered = filtered.filter((student) => student.class === selectedClass)
    }

    setFilteredStudents(filtered)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Students</h2>
          <p className="text-muted-foreground">Manage and view your students</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student List</CardTitle>
          <CardDescription>View and search for students assigned to your classes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, email, ID..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                {classes.map((className, index) => (
                  <SelectItem key={index} value={className}>
                    {className}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Loading students...</span>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="text-center py-8 border rounded-lg">
              <UserCircle className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
              <h3 className="text-lg font-medium">No students found</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {searchQuery || selectedClass !== "all"
                  ? "Try adjusting your search or filters"
                  : "No students are currently assigned to your classes"}
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-sankalp-100">
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Subjects</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student._id}>
                      <TableCell className="font-medium">{student.studentId || "N/A"}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <UserCircle className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div>{student.name}</div>
                            <div className="text-xs text-muted-foreground">{student.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-sankalp-50">
                          {student.class}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {student.subjects && student.subjects.length > 0 ? (
                            student.subjects.map((subject, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {subject}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-muted-foreground text-xs">No subjects</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col text-xs">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span>{student.parentContact || "N/A"}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Mail className="h-3 w-3" />
                            <span>{student.parentName || "N/A"}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/dashboard/teacher/students/${student._id}`}>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </Link>
                          <Link href={`/dashboard/teacher/marks?studentId=${student._id}`}>
                            <Button variant="outline" size="sm">
                              <BookOpen className="h-4 w-4 mr-1" />
                              Marks
                            </Button>
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
