import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  console.log('=== Contact API Called ===');
  
  try {
    const { name, email, subject, message } = await request.json();
    console.log('Form data received:', { name, email, subject });

    // Validate input
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Invalid email address' },
        { status: 400 }
      );
    }

    console.log('Creating transporter with config:');
    console.log('Host:', process.env.SMTP_HOST);
    console.log('Port:', process.env.SMTP_PORT);
    console.log('Secure:', process.env.SMTP_SECURE);
    console.log('User:', process.env.SMTP_USER);

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      // Add these for better Gmail compatibility
      tls: {
        rejectUnauthorized: false
      }
    });

    // Verify connection
    console.log('Verifying transporter connection...');
    await transporter.verify();
    console.log('✅ Transporter verified successfully');

    // Email to you (notification)
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.RECIPIENT_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937; border-bottom: 3px solid #000; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p style="margin: 0;"><strong>Message:</strong></p>
            <p style="margin: 10px 0; white-space: pre-wrap;">${message}</p>
          </div>
          
          <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
            Reply to this email to respond directly to ${name}
          </p>
        </div>
      `,
    };

    // Send email
    console.log('Sending notification email...');
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Notification email sent:', info.messageId);

    // Send auto-reply to the sender
    const autoReplyOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Thanks for reaching out!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937;">Hi ${name},</h2>
          
          <p style="line-height: 1.6; color: #4b5563;">
            Thank you for getting in touch! I've received your message and will get back to you as soon as possible.
          </p>
          
          <p style="line-height: 1.6; color: #4b5563;">
            In the meantime, feel free to check out my other projects or connect with me on social media.
          </p>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="margin: 0; color: #6b7280; font-size: 14px;">
              Best regards,<br>
              <strong>Abdulsalam Olonade</strong><br>
              Full-Stack Developer
            </p>
          </div>
        </div>
      `,
    };

    console.log('Sending auto-reply...');
    await transporter.sendMail(autoReplyOptions);
    console.log('✅ Auto-reply sent');

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Error sending email:');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Full error:', error);
    
    return NextResponse.json(
      { message: 'Failed to send email', error: error.message },
      { status: 500 }
    );
  }
}