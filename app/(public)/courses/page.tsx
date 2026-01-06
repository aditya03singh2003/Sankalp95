import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

const courses = [
  { id: 1, title: 'JEE Mains Preparation', description: 'Comprehensive course covering Physics, Chemistry, and Mathematics.', duration: '12 months', price: '₹45,000' },
  { id: 2, title: 'NEET Preparation', description: 'Complete preparation covering Physics, Chemistry, and Biology.', duration: '12 months', price: '₹48,000' },
  { id: 3, title: 'Class 12 Board Exam', description: 'Focused preparation for Class 12 Board exams.', duration: '9 months', price: '₹35,000' },
  { id: 4, title: 'Class 11 Foundation', description: 'Strong foundation course for competitive exams.', duration: '9 months', price: '₹32,000' },
  { id: 5, title: 'Class 10 Board Exam', description: 'Comprehensive preparation for Class 10 Board exams.', duration: '9 months', price: '₹28,000' },
  { id: 6, title: 'Class 9 Foundation', description: 'Foundation course to build strong concepts.', duration: '9 months', price: '₹25,000' },
]

export default function CoursesPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Courses</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore our comprehensive range of courses designed to help students excel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Duration:</span>
                  <span>{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Fee:</span>
                  <span className="font-bold text-primary">{course.price}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Enroll Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
