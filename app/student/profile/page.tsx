'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { User, Mail, Phone, BookOpen, Calendar, CreditCard, Edit, Save, X } from 'lucide-react'

interface StudentProfile {
  name: string
  email: string
  admissionNo: string
  rollNumber: number
  class: string
  className: string
  section: string
  subjects: string[]
  parentName: string
  parentContact: string
  feeStatus: string
  createdAt: string
}

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/student/profile')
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

  if (!profile) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Profile not found</p>
        </CardContent>
      </Card>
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
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              <p className="text-muted-foreground">{profile.email}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                <Badge variant="outline">{profile.class}</Badge>
                <Badge variant="outline">Roll No: {profile.rollNumber}</Badge>
                <Badge className={
                  profile.feeStatus === 'paid' ? 'bg-green-500' :
                  profile.feeStatus === 'partial' ? 'bg-amber-500' : 'bg-red-500'
                }>
                  Fee: {profile.feeStatus}
                </Badge>
              </div>
            </div>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? <X className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
              {editing ? 'Cancel' : 'Edit'}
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
                <p className="font-medium">{profile.name}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Admission No</Label>
                <p className="font-medium">{profile.admissionNo}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Email</Label>
                <p className="font-medium">{profile.email}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Roll Number</Label>
                <p className="font-medium">{profile.rollNumber}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Academic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Class</Label>
                <p className="font-medium">{profile.className || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Section</Label>
                <p className="font-medium">{profile.section || 'N/A'}</p>
              </div>
            </div>
            <div>
              <Label className="text-muted-foreground">Subjects</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {profile.subjects?.map((subject, i) => (
                  <Badge key={i} variant="secondary">{subject}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parent/Guardian Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Parent/Guardian Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Parent Name</Label>
              <p className="font-medium">{profile.parentName}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Contact Number</Label>
              <p className="font-medium">{profile.parentContact}</p>
            </div>
          </CardContent>
        </Card>

        {/* Fee Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Fee Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Fee Status</Label>
              <div className="mt-2">
                <Badge className={
                  profile.feeStatus === 'paid' ? 'bg-green-500' :
                  profile.feeStatus === 'partial' ? 'bg-amber-500' : 'bg-red-500'
                }>
                  {profile.feeStatus.charAt(0).toUpperCase() + profile.feeStatus.slice(1)}
                </Badge>
              </div>
            </div>
            <div>
              <Label className="text-muted-foreground">Enrolled Since</Label>
              <p className="font-medium">
                {new Date(profile.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
