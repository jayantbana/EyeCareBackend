import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, subject, legalMatter, message } = body;

    // Send email to admin
    const { data, error } = await resend.emails.send({
      from: 'Law Firm Website <onboarding@resend.dev>', // Resend's test domain
      to: [process.env.ADMIN_EMAIL],
      subject: `New Contact Form Inquiry - ${fullName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #8B0000; color: white; padding: 20px; text-align: center; }
              .header h1 { margin: 0; font-size: 24px; }
              .content { background: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
              .field { margin-bottom: 20px; }
              .label { font-weight: bold; color: #8B0000; display: block; margin-bottom: 5px; }
              .value { background: white; padding: 10px; border-left: 3px solid #C5A572; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
              .urgent { background: #fff3cd; border: 1px solid #ffc107; padding: 15px; margin-bottom: 20px; border-radius: 4px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🔔 New Contact Form Inquiry</h1>
              </div>
              
              <div class="content">
                <div class="urgent">
                  <strong>⚡ Action Required:</strong> A potential client has contacted you through your website.
                </div>

                <div class="field">
                  <span class="label">👤 Full Name:</span>
                  <div class="value">${fullName}</div>
                </div>

                <div class="field">
                  <span class="label">📧 Email Address:</span>
                  <div class="value"><a href="mailto:${email}">${email}</a></div>
                </div>

                <div class="field">
                  <span class="label">📱 Phone Number:</span>
                  <div class="value"><a href="tel:${phone}">${phone}</a></div>
                </div>

                <div class="field">
                  <span class="label">📋 Subject:</span>
                  <div class="value">${subject}</div>
                </div>

                <div class="field">
                  <span class="label">⚖️ Type of Legal Matter:</span>
                  <div class="value">${legalMatter}</div>
                </div>

                <div class="field">
                  <span class="label">💬 Message:</span>
                  <div class="value">${message}</div>
                </div>

                <div class="field">
                  <span class="label">🕐 Submitted:</span>
                  <div class="value">${new Date().toLocaleString('en-IN', { 
                    timeZone: 'Asia/Kolkata',
                    dateStyle: 'full',
                    timeStyle: 'short'
                  })}</div>
                </div>
              </div>

              <div class="footer">
                <p>This inquiry was submitted through the contact form on your website.</p>
                <p>Office of Viren Sibal - Legal Chamber</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Email sent successfully',
      emailId: data.id 
    });

  } catch (error) {
    console.error('Server Error:', error);
    return NextResponse.json({ 
      error: 'Failed to send email' 
    }, { status: 500 });
  }
}
