export async function GET() {
  return Response.json({
    hasServiceId: !!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    hasPublicKey: !!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    hasInternshipTemplate: !!process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    hasContactTemplate: !!process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID,
    // Don't log actual values!
  });
}
