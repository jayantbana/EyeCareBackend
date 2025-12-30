import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName, email, phone, dateOfBirth, gender,
      currentAddress, permanentAddress,
      currentInstitution, institutionAddress, degree, currentYear,
      expectedGraduation, cgpa, barCouncilRecognized,
      preferredDuration, preferredStartDate, areaOfInterest,
      previousInternship, previousInternshipDetails,
      skills, languages, motivation, availability,
      referenceName, referenceDesignation, referenceContact, referenceEmail
    } = body;

    const { data, error } = await resend.emails.send({
      from: 'Law Firm Website <onboarding@resend.dev>',
      to: [process.env.ADMIN_EMAIL],
      subject: `New Internship Application - ${fullName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 700px; margin: 0 auto; padding: 20px; }
              .header { background: #8B0000; color: white; padding: 20px; text-align: center; }
              .header h1 { margin: 0; font-size: 24px; }
              .section { background: #f9f9f9; padding: 20px; margin: 20px 0; border-left: 4px solid #C5A572; }
              .section-title { color: #8B0000; font-size: 18px; font-weight: bold; margin-bottom: 15px; border-bottom: 2px solid #C5A572; padding-bottom: 5px; }
              .field { margin-bottom: 12px; }
              .label { font-weight: bold; color: #555; }
              .value { margin-left: 10px; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
              .highlight { background: #fff3cd; padding: 10px; margin: 10px 0; border-radius: 4px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📄 New Internship Application</h1>
              </div>

              <div class="highlight">
                <strong>🎓 Student Details:</strong> ${fullName} from ${currentInstitution}<br>
                <strong>📧 Contact:</strong> ${email} | ${phone}<br>
                <strong>🗓️ Preferred Start:</strong> ${preferredStartDate} | Duration: ${preferredDuration}
              </div>

              <!-- Personal Information -->
              <div class="section">
                <div class="section-title">👤 Personal Information</div>
                <div class="field"><span class="label">Full Name:</span><span class="value">${fullName}</span></div>
                <div class="field"><span class="label">Email:</span><span class="value"><a href="mailto:${email}">${email}</a></span></div>
                <div class="field"><span class="label">Phone:</span><span class="value"><a href="tel:${phone}">${phone}</a></span></div>
                <div class="field"><span class="label">Date of Birth:</span><span class="value">${dateOfBirth}</span></div>
                <div class="field"><span class="label">Gender:</span><span class="value">${gender}</span></div>
                <div class="field"><span class="label">Current Address:</span><span class="value">${currentAddress}</span></div>
                <div class="field"><span class="label">Permanent Address:</span><span class="value">${permanentAddress}</span></div>
              </div>

              <!-- Academic Information -->
              <div class="section">
                <div class="section-title">🎓 Academic Qualifications</div>
                <div class="field"><span class="label">Institution:</span><span class="value">${currentInstitution}</span></div>
                <div class="field"><span class="label">Location:</span><span class="value">${institutionAddress || 'Not provided'}</span></div>
                <div class="field"><span class="label">Degree:</span><span class="value">${degree}</span></div>
                <div class="field"><span class="label">Current Year:</span><span class="value">${currentYear}</span></div>
                <div class="field"><span class="label">Expected Graduation:</span><span class="value">${expectedGraduation}</span></div>
                <div class="field"><span class="label">CGPA/Percentage:</span><span class="value">${cgpa}</span></div>
                <div class="field"><span class="label">Bar Council Recognized:</span><span class="value">${barCouncilRecognized}</span></div>
              </div>

              <!-- Internship Details -->
              <div class="section">
                <div class="section-title">⚖️ Internship Details</div>
                <div class="field"><span class="label">Preferred Duration:</span><span class="value">${preferredDuration}</span></div>
                <div class="field"><span class="label">Start Date:</span><span class="value">${preferredStartDate}</span></div>
                <div class="field"><span class="label">Area of Interest:</span><span class="value">${areaOfInterest}</span></div>
                <div class="field"><span class="label">Availability:</span><span class="value">${availability}</span></div>
                <div class="field"><span class="label">Previous Internship:</span><span class="value">${previousInternship}</span></div>
                ${previousInternship === 'yes' ? `<div class="field"><span class="label">Details:</span><span class="value">${previousInternshipDetails}</span></div>` : ''}
              </div>

              <!-- Additional Information -->
              <div class="section">
                <div class="section-title">💡 Additional Information</div>
                <div class="field"><span class="label">Skills:</span><span class="value">${skills || 'Not specified'}</span></div>
                <div class="field"><span class="label">Languages:</span><span class="value">${languages}</span></div>
                <div class="field"><span class="label">Motivation:</span><br><span class="value">${motivation}</span></div>
              </div>

              <!-- References -->
              ${referenceName ? `
              <div class="section">
                <div class="section-title">📞 Academic Reference</div>
                <div class="field"><span class="label">Name:</span><span class="value">${referenceName}</span></div>
                <div class="field"><span class="label">Designation:</span><span class="value">${referenceDesignation}</span></div>
                <div class="field"><span class="label">Contact:</span><span class="value">${referenceContact}</span></div>
                <div class="field"><span class="label">Email:</span><span class="value"><a href="mailto:${referenceEmail}">${referenceEmail}</a></span></div>
              </div>
              ` : ''}

              <div class="section">
                <div class="field"><span class="label">🕐 Submitted:</span><span class="value">${new Date().toLocaleString('en-IN', { 
                  timeZone: 'Asia/Kolkata',
                  dateStyle: 'full',
                  timeStyle: 'short'
                })}</span></div>
              </div>

              <div class="footer">
                <p>This application was submitted through the internship form on your website.</p>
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
