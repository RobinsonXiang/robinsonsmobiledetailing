import { NextResponse } from 'next/server';

// Requires RESEND_API_KEY in .env.local
// Sign up free at resend.com → get API key → paste in .env.local as RESEND_API_KEY=re_...

export async function POST(req: Request) {
  const data = await req.json();

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn('RESEND_API_KEY not set - quote request logged but not emailed:', data.name);
    return NextResponse.json({ success: true });
  }

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "Robinson's Detailing <onboarding@resend.dev>",
      to: 'robinsonxiang123@gmail.com',
      subject: `New Quote Request - ${data.name} · ${data.carYear} ${data.carMake} ${data.carModel}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a;">
          <div style="background: #1a1a1a; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #C9A84C; margin: 0; font-size: 20px;">New Quote Request</h2>
          </div>
          <div style="background: #f8f8f8; padding: 24px 32px; border-radius: 0 0 8px 8px; border: 1px solid #e5e5e5; border-top: none;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #666; width: 140px; font-size: 14px;">Name</td>
                <td style="padding: 8px 0; font-weight: 600; font-size: 14px;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px;">Phone</td>
                <td style="padding: 8px 0; font-weight: 600; font-size: 14px;">
                  <a href="tel:${data.phone}" style="color: #C9A84C;">${data.phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px;">Vehicle</td>
                <td style="padding: 8px 0; font-weight: 600; font-size: 14px;">${data.carYear} ${data.carMake} ${data.carModel}</td>
              </tr>
            </table>
            <h3 style="color: #C9A84C; font-size: 14px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em;">Services Requested</h3>
            <ul style="margin: 0; padding-left: 20px;">
              ${(data.services as string[]).map((s) => `<li style="margin-bottom: 6px; font-size: 14px;">${s}</li>`).join('')}
            </ul>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Resend email failed:', err);
    return NextResponse.json({ success: false, error: 'Email failed' }, { status: 500 });
  }
}
