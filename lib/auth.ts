import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { connectToDatabase } from '@/lib/db'
import User from '@/models/User'
import Student from '@/models/Student'
import Teacher from '@/models/Teacher'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please provide email and password')
        }

        await connectToDatabase()

        // Find user by email (include password for comparison)
        let user = await User.findOne({ email: credentials.email }).select('+password')

        // If not found, try finding by admission number (student) or employee ID (teacher)
        if (!user) {
          const student = await Student.findOne({ admissionNo: credentials.email })
          if (student) {
            user = await User.findById(student.userId).select('+password')
          }
        }

        if (!user) {
          const teacher = await Teacher.findOne({ employeeId: credentials.email })
          if (teacher) {
            user = await User.findById(teacher.userId).select('+password')
          }
        }

        if (!user) {
          throw new Error('No user found with this email or ID')
        }

        if (!user.isActive) {
          throw new Error('Account is deactivated. Please contact administrator.')
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password)

        if (!isPasswordValid) {
          throw new Error('Invalid password')
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          image: user.profileImage || '',
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      // Handle session update
      if (trigger === 'update' && session) {
        token.name = session.name
        token.email = session.email
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
}

export default authOptions
