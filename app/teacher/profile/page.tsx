'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Label } from '@/components/ui/label'
import { User, Mail, Phone, BookOpen, Calendar, Briefcase, GraduationCap, Edit } from 'lucide-react'

export default function TeacherProfilePage() {
  const { data: session } = useSession()
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/teacher/profile')
      const data = await res.json()
      if (data.success) {
        setProfile(data.profile)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {session?.user?.name?.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold">{session?.user?.name}</h1>
              <p className="text-muted-foreground">{session?.user?.email}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                <Badge variant="outline">
                  <Briefcase className="h-3 w-3 mr-1" />
                  {profile?.employeeId || 'N/A'}
                </Badge>
                <Badge className="bg-purple-500">Teacher</Badge>
                {profile?.isActive && <Badge className="bg-green-500">Active</Badge>}
              </div>
            </div>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" /> Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Full Name</Label>
                <p className="font-medium">{session?.user?.name}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Employee ID</Label>
                <p className="font-medium">{profile?.employeeId || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Email</Label>
                <p className="font-medium">{session?.user?.email}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Contact</Label>
                <p className="font-medium">{profile?.contactNumber || 'N/A'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Professional Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Qualification</Label>
                <p className="font-medium">{profile?.qualification || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Experience</Label>
                <p className="font-medium">{profile?.experience || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Specialization</Label>
                <p className="font-medium">{profile?.specialization || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Joining Date</Label>
                <p className="font-medium">
                  {profile?.joiningDate 
                    ? new Date(profile.joiningDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                    : 'N/A'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subjects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Subjects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {profile?.subjects?.map((subject: string, i: number) => (
                <Badge key={i} variant="secondary" className="text-sm py-1 px-3">
                  {subject}
                </Badge>
              )) || <p className="text-muted-foreground">No subjects assigned</p>}
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-blue-500/10 text-center">
                <p className="text-2xl font-bold text-blue-600">5</p>
                <p className="text-sm text-muted-foreground">Classes</p>
              </div>
              <div className="p-4 rounded-lg bg-green-500/10 text-center">
                <p className="text-2xl font-bold text-green-600">85</p>
                <p className="text-sm text-muted-foreground">Students</p>
              </div>
              <div className="p-4 rounded-lg bg-purple-500/10 text-center">
                <p className="text-2xl font-bold text-purple-600">95%</p>
                <p className="text-sm text-muted-foreground">Attendance</p>
              </div>
              <div className="p-4 rounded-lg bg-amber-500/10 text-center">
                <p className="text-2xl font-bold text-amber-600">12</p>
                <p className="text-sm text-muted-foreground">Tests Conducted</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
