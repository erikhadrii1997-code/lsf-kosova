import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          success: false,
          message: 'All required fields must be filled',
        },
        { status: 400 }
      )
    }

    // In production, you would send this to your Express server or email service
    // For now, we'll just return success
    // You can also use a service like SendGrid, Resend, or your own SMTP server

    // Example: Send to Express server
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, phone, subject, message }),
    })

    if (!response.ok) {
      throw new Error('Failed to send message')
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
      data,
    })
  } catch (error: any) {
    console.error('Error sending contact form:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to send message',
        error: error.message,
      },
      { status: 500 }
    )
  }
}

