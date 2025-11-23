import { NextRequest, NextResponse } from 'next/server'
import { generateToken, verifyToken } from '@/lib/jwt'

export async function GET(request: NextRequest) {
  try {
    // Test token generation and verification
    const testPayload = { userId: 'test123', email: 'test@example.com' }
    const token = generateToken(testPayload)
    const decoded = verifyToken(token)
    
    return NextResponse.json({
      success: true,
      generatedToken: token,
      decodedPayload: decoded,
      secret: process.env.JWT_SECRET ? 'Set' : 'Not set'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}