import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  BarChart, BookOpen, Users, Video, GraduationCap, Clock, Award,
  CheckCircle, ArrowRight, Star, Phone, Calendar,
} from 'lucide-react'

const stats = [
  { value: '500+', label: 'Students Enrolled', icon: Users },
  { value: '15+', label: 'Expert Teachers', icon: GraduationCap },
  { value: '14+', label: 'Years Experience', icon: Award },
  { value: '95%', label: 'Success Rate', icon: BarChart },
]

const features = [
  {
    icon: Video,
    title: 'Live Interactive Classes',
    description: 'Attend real-time classes with expert teachers and get your doubts cleared instantly.',
  },
  {
    icon: BookOpen,
    title: 'Recorded Lectures',
    description: 'Access recorded lectures anytime, anywhere. Learn at your own pace.',
  },
  {
    icon: BarChart,
    title: 'Progress Tracking',
    description: 'Track your performance with detailed analytics and personalized insights.',
  },
  {
    icon: Calendar,
    title: 'Flexible Schedule',
    description: 'Choose from multiple batches that fit your schedule perfectly.',
  },
]

const courses = [
  { class: 'Class 9-10', subjects: 'All Subjects', price: '₹2,000/month' },
  { class: 'Class 11-12 PCM', subjects: 'Physics, Chemistry, Math', price: '₹3,000/month' },
  { class: 'Class 11-12 PCB', subjects: 'Physics, Chemistry, Biology', price: '₹3,000/month' },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-yellow-950/20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="text-center lg:text-left space-y-6">
                <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 px-4 py-1.5">
                  🎓 Admissions Open for 2024-25
                </Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  Unlock Your{' '}
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                    Academic Potential
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                  Join Sankalp95 Coaching for expert guidance in Classes 1-12. Quality education with personalized attention for every student.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Link href="/register">
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg">
                      Start Learning Today
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      View Courses
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-background" />
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">500+</span> students already enrolled
                  </div>
                </div>
              </div>
              <div className="relative hidden lg:block">
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-3xl blur-3xl" />
                <div className="relative bg-background rounded-2xl shadow-2xl p-6 border">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                        <Video className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Live Class Starting</p>
                        <p className="text-sm text-muted-foreground">Physics - Laws of Motion</p>
                      </div>
                      <Badge className="ml-auto">Now</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Students Online', value: '45' },
                        { label: 'Duration', value: '90 min' },
                      ].map((item) => (
                        <div key={item.label} className="bg-muted/50 rounded-lg p-3 text-center">
                          <p className="text-2xl font-bold">{item.value}</p>
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full">Join Class</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 sm:py-16 border-b bg-background">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge className="mb-4">Why Choose Us</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Everything You Need to Excel
              </h2>
              <p className="text-muted-foreground">
                Our comprehensive platform provides all the tools and resources for academic success.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Preview */}
        <section className="py-16 sm:py-20 bg-muted/50">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge className="mb-4">Our Courses</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Affordable Quality Education
              </h2>
              <p className="text-muted-foreground">
                Choose from our range of courses designed for different classes and streams.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {courses.map((course) => (
                <Card key={course.class} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-400/20 to-orange-400/20 rounded-bl-full" />
                  <CardHeader>
                    <CardTitle>{course.class}</CardTitle>
                    <CardDescription>{course.subjects}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-primary">{course.price}</p>
                    <ul className="mt-4 space-y-2">
                      {['Live Classes', 'Recorded Lectures', 'Study Material', 'Doubt Sessions'].map((item) => (
                        <li key={item} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/fee-details">
                <Button variant="outline" size="lg">
                  View Complete Fee Structure
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 sm:py-20 bg-muted/30">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Our Founder</Badge>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                Led by Pankaj Chauhan
              </h2>
              <p className="text-muted-foreground mb-6">
                With over 14 years of experience in education, Pankaj Chauhan founded Sankalp95 Coaching 
                with a mission to provide quality education to every student. His dedication and innovative 
                teaching methods have helped hundreds of students achieve their academic dreams.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Award className="h-4 w-4 text-primary" />
                <span>Founder & Director, Sankalp95 Coaching</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-amber-500 to-orange-500">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/90 mb-8">
                Join thousands of students who have achieved their academic goals with Sankalp95 Coaching by Pankaj Chauhan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Register Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-amber-600">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
