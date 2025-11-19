import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message, interests, formType } = body;

    // Here you would integrate with your email service (Resend, SendGrid, etc.)
    // For now, we'll just log and return success
    
    console.log('Form submission:', {
      formType,
      name,
      email,
      phone,
      message,
      interests
    });

    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'forms@yourdomain.com',
    //   to: process.env.RECIPIENT_EMAIL || 'your@email.com',
    //   subject: `New ${formType} Form Submission`,
    //   html: `
    //     <h2>New ${formType} Submission</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone}</p>
    //     <p><strong>Message:</strong> ${message}</p>
    //     ${interests ? `<p><strong>Interests:</strong> ${interests}</p>` : ''}
    //   `
    // });

    return NextResponse.json(
      { success: true, message: 'Form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit form' },
      { status: 500 }
    );
  }
}