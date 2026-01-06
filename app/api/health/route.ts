import { NextResponse } from 'next/server'
import { connectToDatabase, isConnected, getConnectionStatus } from '@/lib/db'

export async function GET() {
  const startTime = Date.now()
  
  try {
    await connectToDatabase()
    const responseTime = Date.now() - startTime
    
    return NextResponse.json({
      status: 'ok',
      database: {
        connected: isConnected(),
        status: getConnectionStatus(),
        responseTime: `${responseTime}ms`,
      },
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    })
  } catch (error: any) {
    const responseTime = Date.now() - startTime
    
    console.error('Health check failed:', error.message)
    
    return NextResponse.json({
      status: 'error',
      database: {
        connected: false,
        status: getConnectionStatus(),
        error: error.message,
        responseTime: `${responseTime}ms`,
      },
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    }, { status: 500 })
  }
}
