import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectToDatabase } from '@/lib/db'
import User from '@/models/User'
import Student from '@/models/Student'
import Teacher from '@/models/Teacher'
import Class from '@/models/Class'
import StudentAttendance from '@/models/StudentAttendance'
import TeacherAttendance from '@/models/TeacherAttendance'
import Marks from '@/models/Marks'
import Payment from '@/models/Payment'

export async function POST() {
  try {
    await connectToDatabase()
    console.log('🌱 Starting database seed...')

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Student.deleteMany({}),
      Teacher.deleteMany({}),
      Class.deleteMany({}),
      StudentAttendance.deleteMany({}),
      TeacherAttendance.deleteMany({}),
      Marks.deleteMany({}),
      Payment.deleteMany({}),
    ])
    console.log('🗑️ Cleared existing data')

    // Drop old indexes that might conflict
    try {
      await Class.collection.dropIndex('name_1')
      console.log('🗑️ Dropped old name_1 index on classes')
    } catch (e) {
      // Index might not exist, ignore
    }

    const hashedPassword = await bcrypt.hash('password123', 10)

    // ========== CREATE ADMIN ==========
    const adminUser = await User.create({
      name: 'Pankaj Chauhan',
      email: 'admin@sankalp95.com',
      password: hashedPassword,
      role: 'admin',
      isActive: true,
    })
    console.log('✅ Created admin user')

    // ========== CREATE TEACHERS ==========
    const teacherData = [
      { name: 'Dr. Amit Kumar', email: 'amit@sankalp95.com', subjects: ['Mathematics'], emp: 'TCH001', qualification: 'Ph.D Mathematics', experience: '10 years' },
      { name: 'Mrs. Priya Singh', email: 'priya@sankalp95.com', subjects: ['Physics'], emp: 'TCH002', qualification: 'M.Sc Physics', experience: '8 years' },
      { name: 'Mr. Rajesh Verma', email: 'rajesh@sankalp95.com', subjects: ['Chemistry'], emp: 'TCH003', qualification: 'M.Sc Chemistry', experience: '6 years' },
      { name: 'Mrs. Sunita Sharma', email: 'sunita@sankalp95.com', subjects: ['Biology'], emp: 'TCH004', qualification: 'M.Sc Biology', experience: '7 years' },
      { name: 'Mr. Vikash Gupta', email: 'vikash@sankalp95.com', subjects: ['English'], emp: 'TCH005', qualification: 'M.A English', experience: '5 years' },
    ]

    const teachers: any[] = []
    for (const t of teacherData) {
      const user = await User.create({
        name: t.name,
        email: t.email,
        password: hashedPassword,
        role: 'teacher',
        isActive: true,
      })
      const teacher = await Teacher.create({
        userId: user._id,
        employeeId: t.emp,
        contactNumber: `98765${String(teachers.length).padStart(5, '0')}`,
        subjects: t.subjects,
        qualification: t.qualification,
        experience: t.experience,
        salary: 45000 + (teachers.length * 5000),
        joiningDate: new Date(2020, teachers.length, 1),
        isActive: true,
      })
      teachers.push({ user, teacher })
    }
    console.log('✅ Created 5 teachers')

    // ========== CREATE CLASSES WITH SECTIONS ==========
    const classData = [
      { name: 'Class 9', section: 'A', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'] },
      { name: 'Class 9', section: 'B', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'] },
      { name: 'Class 10', section: 'A', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'] },
      { name: 'Class 10', section: 'B', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'] },
      { name: 'Class 11', section: 'PCM', subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'] },
      { name: 'Class 11', section: 'PCB', subjects: ['Physics', 'Chemistry', 'Biology', 'English'] },
      { name: 'Class 12', section: 'PCM', subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'] },
      { name: 'Class 12', section: 'PCB', subjects: ['Physics', 'Chemistry', 'Biology', 'English'] },
    ]

    const classes = await Class.insertMany(
      classData.map((c, i) => ({
        name: c.name,
        section: c.section,
        description: `${c.name} Section ${c.section}`,
        subjects: c.subjects,
        teacherId: teachers[i % teachers.length].teacher._id,
        maxStudents: 40,
        academicYear: '2024-25',
      }))
    )
    console.log('✅ Created 8 classes with sections')

    // ========== CREATE STUDENTS ==========
    const studentNames = [
      'Rahul Sharma', 'Ananya Gupta', 'Vikram Singh', 'Priya Patel', 'Arjun Kumar',
      'Sneha Verma', 'Rohan Joshi', 'Kavya Reddy', 'Aditya Mishra', 'Neha Agarwal',
      'Mohit Yadav', 'Pooja Kumari', 'Saurabh Tiwari', 'Riya Saxena', 'Deepak Chauhan',
      'Anjali Singh', 'Karan Mehta', 'Divya Sharma', 'Nikhil Verma', 'Shreya Gupta',
      'Amit Pandey', 'Sakshi Jain', 'Varun Kapoor', 'Nisha Rani', 'Rajat Kumar',
    ]

    const students: any[] = []
    for (let i = 0; i < studentNames.length; i++) {
      const classIndex = i % classes.length
      const user = await User.create({
        name: studentNames[i],
        email: `student${i + 1}@sankalp95.com`,
        password: hashedPassword,
        role: 'student',
        isActive: true,
      })
      const student = await Student.create({
        userId: user._id,
        classId: classes[classIndex]._id,
        admissionNo: `SNK2024${String(i + 1).padStart(3, '0')}`,
        rollNumber: (i % 10) + 1,
        subjects: classData[classIndex].subjects,
        parentName: `Mr. ${studentNames[i].split(' ')[1]}`,
        parentContact: `91${String(9800000000 + i)}`,
        feeStatus: i % 4 === 0 ? 'paid' : i % 4 === 1 ? 'unpaid' : i % 4 === 2 ? 'partial' : 'paid',
      })
      students.push({ user, student, classIndex })
    }
    console.log('✅ Created 25 students')


    // ========== CREATE STUDENT ATTENDANCE (Last 60 days, date-wise) ==========
    const studentAttendanceRecords: any[] = []
    const today = new Date()
    
    for (const { student, classIndex } of students) {
      for (let d = 0; d < 60; d++) {
        const date = new Date(today)
        date.setDate(date.getDate() - d)
        date.setHours(0, 0, 0, 0)
        
        // Skip Sundays
        if (date.getDay() === 0) continue
        
        // Random attendance with realistic distribution (85% present, 10% absent, 5% leave)
        const rand = Math.random()
        let status: 'present' | 'absent' | 'leave'
        if (rand < 0.85) status = 'present'
        else if (rand < 0.95) status = 'absent'
        else status = 'leave'

        // Create attendance for each subject
        for (const subject of classData[classIndex].subjects) {
          studentAttendanceRecords.push({
            studentId: student._id,
            date: new Date(date),
            status,
            subject,
            markedBy: teachers.find(t => t.teacher.subjects.includes(subject))?.user._id || teachers[0].user._id,
            notes: status === 'leave' ? 'Medical leave' : undefined,
          })
        }
      }
    }
    
    // Insert in batches to avoid memory issues
    const batchSize = 1000
    for (let i = 0; i < studentAttendanceRecords.length; i += batchSize) {
      const batch = studentAttendanceRecords.slice(i, i + batchSize)
      await StudentAttendance.insertMany(batch, { ordered: false }).catch(() => {})
    }
    console.log(`✅ Created ${studentAttendanceRecords.length} student attendance records (60 days)`)

    // ========== CREATE TEACHER ATTENDANCE (Last 60 days, date-wise) ==========
    const teacherAttendanceRecords: any[] = []
    
    for (const { teacher } of teachers) {
      for (let d = 0; d < 60; d++) {
        const date = new Date(today)
        date.setDate(date.getDate() - d)
        date.setHours(0, 0, 0, 0)
        
        // Skip Sundays
        if (date.getDay() === 0) continue
        
        // Teachers have higher attendance (95% present)
        const rand = Math.random()
        let status: 'present' | 'absent' | 'leave'
        if (rand < 0.95) status = 'present'
        else if (rand < 0.98) status = 'absent'
        else status = 'leave'

        teacherAttendanceRecords.push({
          teacherId: teacher._id,
          date: new Date(date),
          status,
          markedBy: adminUser._id,
          notes: status === 'leave' ? 'Personal leave' : undefined,
        })
      }
    }
    
    await TeacherAttendance.insertMany(teacherAttendanceRecords, { ordered: false }).catch(() => {})
    console.log(`✅ Created ${teacherAttendanceRecords.length} teacher attendance records (60 days)`)

    // ========== CREATE MARKS ==========
    const tests = [
      { name: 'Unit Test 1', totalMarks: 25, date: new Date(2024, 6, 15) },
      { name: 'Mid Term', totalMarks: 100, date: new Date(2024, 8, 20) },
      { name: 'Unit Test 2', totalMarks: 25, date: new Date(2024, 10, 10) },
      { name: 'Pre-Board', totalMarks: 100, date: new Date(2024, 11, 15) },
    ]
    
    const marksRecords: any[] = []
    for (const { student, classIndex } of students) {
      for (const subject of classData[classIndex].subjects) {
        for (const test of tests) {
          // Generate realistic marks (60-100% range)
          const percentage = 0.6 + (Math.random() * 0.4)
          marksRecords.push({
            studentId: student._id,
            subject,
            testName: test.name,
            marks: Math.round(test.totalMarks * percentage),
            totalMarks: test.totalMarks,
            assignedBy: teachers.find(t => t.teacher.subjects.includes(subject))?.user._id || teachers[0].user._id,
            date: test.date,
          })
        }
      }
    }
    await Marks.insertMany(marksRecords)
    console.log(`✅ Created ${marksRecords.length} marks records`)

    // ========== CREATE PAYMENT RECORDS ==========
    const months = [
      { name: 'April', year: 2024 },
      { name: 'May', year: 2024 },
      { name: 'June', year: 2024 },
      { name: 'July', year: 2024 },
      { name: 'August', year: 2024 },
      { name: 'September', year: 2024 },
      { name: 'October', year: 2024 },
      { name: 'November', year: 2024 },
      { name: 'December', year: 2024 },
    ]
    
    const paymentRecords: any[] = []
    for (const { student } of students) {
      for (const month of months) {
        const isPaid = Math.random() > 0.25
        const paymentDate = new Date(month.year, months.indexOf(month) + 3, Math.floor(Math.random() * 10) + 1)
        paymentRecords.push({
          studentId: student._id,
          amount: 3500,
          month: month.name,
          year: month.year,
          status: isPaid ? 'paid' : 'pending',
          paymentDate: isPaid ? paymentDate : null,
          paymentMethod: isPaid ? ['cash', 'upi', 'bank'][Math.floor(Math.random() * 3)] : null,
        })
      }
    }
    await Payment.insertMany(paymentRecords)
    console.log(`✅ Created ${paymentRecords.length} payment records`)

    console.log('🎉 Database seeded successfully!')

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        admin: 1,
        teachers: teachers.length,
        students: students.length,
        classes: classes.length,
        studentAttendanceRecords: studentAttendanceRecords.length,
        teacherAttendanceRecords: teacherAttendanceRecords.length,
        marksRecords: marksRecords.length,
        paymentRecords: paymentRecords.length,
      },
      credentials: {
        admin: { email: 'admin@sankalp95.com', password: 'password123' },
        teachers: teacherData.map(t => ({ email: t.email, password: 'password123', name: t.name })),
        students: [
          { email: 'student1@sankalp95.com', password: 'password123', name: 'Rahul Sharma' },
          { email: 'student2@sankalp95.com', password: 'password123', name: 'Ananya Gupta' },
        ],
      },
      classes: classData.map(c => `${c.name} - ${c.section}`),
    })
  } catch (error: any) {
    console.error('❌ Seed failed:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Send a POST request to seed the database',
    warning: 'This will clear existing data!',
  })
}
