# Sankalp95 - Project Documentation

> A comprehensive coaching institute management system built with Next.js 15, MongoDB, and NextAuth.js

---

## 📁 Project Structure Overview

```
sankalp95/
├── app/                    # Next.js App Router (Pages & API Routes)
│   ├── (auth)/            # Authentication pages (login, register)
│   ├── (public)/          # Public pages (about, contact, courses)
│   ├── admin/             # Admin dashboard pages
│   ├── teacher/           # Teacher dashboard pages
│   ├── student/           # Student dashboard pages
│   ├── api/               # Backend API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
│
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components (Button, Card, etc.)
│   ├── dashboard/        # Dashboard-specific components
│   └── *.tsx             # Other components (header, footer, etc.)
│
├── models/               # MongoDB/Mongoose schemas (Database models)
│
├── lib/                  # Utility functions and configurations
│   ├── auth.ts          # NextAuth configuration
│   ├── db.ts            # MongoDB connection
│   └── utils.ts         # Helper functions
│
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── public/              # Static files (images, fonts)
├── styles/              # Global styles
│
├── middleware.ts        # Route protection & redirects
├── .env                 # Environment variables (secrets)
└── package.json         # Dependencies
```

---

## 🗄️ Database Structure (MongoDB)

We use **MongoDB** with **Mongoose** ODM. All models are in the `/models` folder.

### Database Collections & Schemas

#### 1. User (users collection)
The main authentication table. Every person (admin, teacher, student) has a User record.

```javascript
{
  _id: ObjectId,           // Auto-generated unique ID
  name: "Rahul Sharma",    // Full name
  email: "rahul@email.com", // Unique email (used for login)
  password: "hashed...",   // Bcrypt hashed password (never store plain text!)
  role: "student",         // "admin" | "teacher" | "student" | "parent"
  profileImage: "/path",   // Optional profile picture
  isActive: true,          // Account status
  createdAt: Date,         // Auto timestamp
  updatedAt: Date          // Auto timestamp
}
```

#### 2. Student (students collection)
Extended profile for students. Links to User via `userId`.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,        // Reference to User._id (WHO is this student)
  classId: ObjectId,       // Reference to Class._id (WHICH class)
  admissionNo: "SNK2024001", // Unique admission number
  rollNumber: 1,
  subjects: ["Mathematics", "Physics", "Chemistry"],
  parentName: "Mr. Sharma",
  parentContact: "9876543210",
  feeStatus: "paid",       // "paid" | "unpaid" | "partial"
  createdAt: Date,
  updatedAt: Date
}
```

#### 3. Teacher (teachers collection)
Extended profile for teachers. Links to User via `userId`.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,        // Reference to User._id
  employeeId: "TCH001",    // Unique employee ID
  contactNumber: "9876543210",
  subjects: ["Mathematics"],
  qualification: "Ph.D Mathematics",
  experience: "10 years",
  salary: 50000,
  joiningDate: Date,
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

#### 4. Class (classes collection)
Represents a class/batch (e.g., "Class 10 - Section A")

```javascript
{
  _id: ObjectId,
  name: "Class 10",        // Class name
  section: "A",            // Section
  subjects: ["Mathematics", "Physics", "Chemistry"],
  teacherId: ObjectId,     // Class teacher reference
  maxStudents: 40,
  academicYear: "2024-25",
  createdAt: Date,
  updatedAt: Date
}
```

#### 5. StudentAttendance (studentattendances collection)
Daily attendance records for students.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId,     // Which student
  date: Date,              // Which date
  status: "present",       // "present" | "absent" | "leave"
  subject: "Mathematics",  // For which subject
  markedBy: ObjectId,      // Teacher who marked (User._id)
  notes: "Medical leave",  // Optional notes
  createdAt: Date,
  updatedAt: Date
}
```

#### 6. Marks (marks collection)
Test/exam marks for students.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId,     // Which student
  subject: "Mathematics",
  testName: "Unit Test 1",
  marks: 85,               // Marks obtained
  totalMarks: 100,         // Maximum marks
  assignedBy: ObjectId,    // Teacher who entered marks
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### 7. Payment (payments collection)
Fee payment records.

```javascript
{
  _id: ObjectId,
  studentId: ObjectId,
  amount: 3500,
  month: "January",
  year: 2024,
  status: "paid",          // "paid" | "pending"
  paymentDate: Date,
  paymentMethod: "upi",    // "cash" | "upi" | "bank"
  createdAt: Date,
  updatedAt: Date
}
```

### Entity Relationships Diagram

```
┌─────────┐       ┌─────────┐       ┌─────────┐
│  User   │──1:1──│ Student │──M:1──│  Class  │
│         │       └─────────┘       └─────────┘
│         │              │
│         │       ┌──────┴──────┬──────────────┐
│         │       │             │              │
│         │       ▼             ▼              ▼
│         │  ┌─────────┐  ┌─────────┐   ┌─────────┐
│         │  │Attendance│  │  Marks  │   │ Payment │
│         │  └─────────┘  └─────────┘   └─────────┘
│         │
│         │──1:1──┌─────────┐
└─────────┘       │ Teacher │
                  └─────────┘
```

---

## 🔐 Authentication Explained (For Beginners)

### What is Authentication?
Authentication = Verifying WHO the user is (login system)

### How it works in this project:

```
1. User enters email + password on /login page
                    ↓
2. Frontend sends POST request to /api/auth/callback/credentials
                    ↓
3. NextAuth.js receives the request
                    ↓
4. Our authorize() function in lib/auth.ts runs:
   - Connects to MongoDB
   - Finds user by email
   - Compares password using bcrypt
   - If match → returns user object
   - If no match → returns null (login fails)
                    ↓
5. NextAuth creates a JWT token (encrypted user info)
                    ↓
6. Token stored in browser cookie (httpOnly, secure)
                    ↓
7. On every request, middleware.ts checks the token
   - Valid token → Allow access
   - No token → Redirect to /login
   - Wrong role → Redirect to /unauthorized
```

### Key Files for Auth:

| File | Purpose |
|------|---------|
| `lib/auth.ts` | NextAuth configuration, login logic |
| `app/api/auth/[...nextauth]/route.ts` | Auth API endpoint |
| `middleware.ts` | Route protection |
| `app/(auth)/login/page.tsx` | Login UI |

### Session & Roles

```javascript
// Get current user in any component
const { data: session } = useSession()

// session object looks like:
{
  user: {
    id: "user_id_here",
    name: "Rahul Sharma",
    email: "rahul@email.com",
    role: "student"  // or "teacher" or "admin"
  }
}
```

---

## 🛣️ API Routes Reference

All API routes are in `/app/api/` folder. Each folder = one endpoint.

### How API Routes Work in Next.js

```
/app/api/student/attendance/route.ts
         ↓
Becomes: GET/POST http://localhost:3000/api/student/attendance
```

### Complete API List

#### 🔓 Public APIs (No login required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/[...nextauth]` | Login/logout (handled by NextAuth) |
| POST | `/api/register` | New user registration |
| POST | `/api/seed` | Populate database with dummy data |
| GET | `/api/health` | Check if server & DB are running |

#### 👨‍🎓 Student APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/student/profile` | Get student's profile info |
| GET | `/api/student/attendance` | Get attendance records |
| GET | `/api/student/marks` | Get test marks |
| GET | `/api/student/payments` | Get fee payment history |

**Query Parameters for `/api/student/attendance`:**
```
?month=2024-01        # Filter by month
?subject=Mathematics  # Filter by subject
```

#### 👨‍🏫 Teacher APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teacher/profile` | Get teacher's profile |
| GET | `/api/teacher/students` | Get students list with stats |
| GET | `/api/teacher/attendance` | Get students for marking attendance |
| POST | `/api/teacher/attendance` | Save attendance records |
| GET | `/api/teacher/marks` | Get marks records |
| POST | `/api/teacher/marks` | Save student marks |

**POST `/api/teacher/attendance` Body:**
```json
{
  "classId": "class_object_id",
  "date": "2024-01-15",
  "subject": "Mathematics",
  "attendance": [
    { "studentId": "student_id_1", "status": "present" },
    { "studentId": "student_id_2", "status": "absent" }
  ]
}
```

**POST `/api/teacher/marks` Body:**
```json
{
  "classId": "class_object_id",
  "subject": "Mathematics",
  "testName": "Unit Test 1",
  "totalMarks": 100,
  "marks": [
    { "studentId": "student_id_1", "marks": 85 },
    { "studentId": "student_id_2", "marks": 72 }
  ]
}
```

---

## 📝 How to Create a New API

### Step-by-Step Guide

**Example: Create an API to get all classes**

#### Step 1: Create the folder and file

```
app/api/classes/route.ts   ← Create this file
```

#### Step 2: Write the API code

```typescript
// app/api/classes/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Class from '@/models/Class'

// GET request handler
export async function GET(req: NextRequest) {
  try {
    // 1. Check if user is logged in
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' }, 
        { status: 401 }
      )
    }

    // 2. Connect to database
    await connectToDatabase()

    // 3. Fetch data from MongoDB
    const classes = await Class.find({}).lean()

    // 4. Return success response
    return NextResponse.json({
      success: true,
      classes: classes,
    })

  } catch (error: any) {
    // 5. Handle errors
    console.error('Error:', error)
    return NextResponse.json(
      { error: error.message }, 
      { status: 500 }
    )
  }
}

// POST request handler (for creating new class)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    // Only admin can create classes
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden' }, 
        { status: 403 }
      )
    }

    await connectToDatabase()

    // Get data from request body
    const body = await req.json()
    const { name, section, subjects } = body

    // Validate required fields
    if (!name || !section) {
      return NextResponse.json(
        { error: 'Name and section are required' }, 
        { status: 400 }
      )
    }

    // Create new class
    const newClass = await Class.create({
      name,
      section,
      subjects: subjects || [],
    })

    return NextResponse.json({
      success: true,
      class: newClass,
    })

  } catch (error: any) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: error.message }, 
      { status: 500 }
    )
  }
}
```

#### Step 3: Add to middleware (if needed)

If your API should be public (no login required), add it to `middleware.ts`:

```typescript
const PUBLIC_API_ROUTES = [
  '/api/auth',
  '/api/seed',
  '/api/health',
  '/api/classes',  // ← Add here if public
]
```

#### Step 4: Test your API

```bash
# Using curl
curl http://localhost:3000/api/classes

# Using Postman
GET http://localhost:3000/api/classes
```

### API Response Format (Standard)

Always use this format for consistency:

```javascript
// Success response
{
  "success": true,
  "data": { ... },        // or "classes", "students", etc.
  "message": "Optional message"
}

// Error response
{
  "success": false,
  "error": "Error description"
}
```

### HTTP Status Codes

| Code | Meaning | When to use |
|------|---------|-------------|
| 200 | OK | Successful GET/PUT |
| 201 | Created | Successful POST (new resource) |
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Not logged in |
| 403 | Forbidden | Logged in but no permission |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Something broke |

---

## 📂 Folder Guide - What Goes Where

| Folder | What to put here |
|--------|------------------|
| `app/api/` | Backend API routes |
| `app/(public)/` | Pages anyone can see (no login) |
| `app/(auth)/` | Login, register pages |
| `app/admin/` | Admin-only pages |
| `app/teacher/` | Teacher-only pages |
| `app/student/` | Student-only pages |
| `components/ui/` | Basic UI components (Button, Card) |
| `components/` | Custom components (Header, Footer) |
| `models/` | Database schemas |
| `lib/` | Utility functions, configs |
| `hooks/` | Custom React hooks |
| `types/` | TypeScript interfaces |
| `public/` | Images, fonts, static files |

---

## 🔧 Common Tasks

### Add a new database model

1. Create file in `/models/YourModel.ts`
2. Define schema with Mongoose
3. Export the model
4. Add to `/models/index.ts` for easy imports

```typescript
// models/Announcement.ts
import mongoose, { Schema, Document } from 'mongoose'

export interface IAnnouncement extends Document {
  title: string
  content: string
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
}

const AnnouncementSchema = new Schema<IAnnouncement>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true })

export default mongoose.models.Announcement || 
  mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema)
```

### Add a new page

1. Create folder in appropriate location
2. Add `page.tsx` file

```
app/student/announcements/page.tsx  ← Creates /student/announcements route
```

### Protect a route by role

Already handled by `middleware.ts`. Just put your page in the right folder:
- `/admin/*` → Only admin can access
- `/teacher/*` → Only teacher can access  
- `/student/*` → Only student can access

---

## 🚀 Quick Commands

```bash
# Start development server
npm run dev

# Seed database with dummy data
# POST request to: http://localhost:3000/api/seed

# Check database connection
# GET request to: http://localhost:3000/api/health
```

---

## 🔑 Login Credentials (After Seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@sankalp95.com | password123 |
| Teacher | amit@sankalp95.com | password123 |
| Student | student1@sankalp95.com | password123 |

---

## 📚 Technologies Used

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework with App Router |
| TypeScript | Type-safe JavaScript |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM (Object Document Mapper) |
| NextAuth.js | Authentication library |
| Tailwind CSS | Styling |
| shadcn/ui | UI component library |
| bcryptjs | Password hashing |

---

## 💡 Tips for Beginners

1. **Always hash passwords** - Never store plain text passwords
2. **Validate input** - Check all user input before saving to DB
3. **Handle errors** - Wrap database calls in try-catch
4. **Use TypeScript** - It catches bugs before runtime
5. **Check session** - Always verify user is logged in for protected routes
6. **Use `.lean()`** - When you just need data, not Mongoose documents

---

*Documentation created for Sankalp95 Coaching Institute Management System*
*Founded by Pankaj Chauhan*
