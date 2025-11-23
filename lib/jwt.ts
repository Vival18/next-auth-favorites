import { SignJWT, jwtVerify } from 'jose'

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production'

// Convert secret to Uint8Array for jose
const secret = new TextEncoder().encode(JWT_SECRET)

export interface JwtPayload {
  userId: string
  email: string
}

export async function generateToken(payload: JwtPayload): Promise<string> {
  console.log('JWT - Generating token for:', payload)
  
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .setIssuedAt()
    .sign(secret)
  
  console.log('JWT - Token generated, length:', token.length)
  return token
}

export async function verifyToken(token: string): Promise<JwtPayload> {
  try {
    console.log('JWT - Verifying token, length:', token.length)
    
    const { payload } = await jwtVerify(token, secret)
    console.log('JWT - Token verified successfully:', payload)
    
    return payload as JwtPayload
  } catch (error) {
    console.error('JWT - Verification failed:', error)
    throw error
  }
}