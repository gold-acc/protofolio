import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all fields.' },
        { status: 400 }
      );
    }

    const html = `
      <div style="background:#F5ECE4;padding:48px 20px;margin:0;font-family:Georgia,'Times New Roman',serif;color:#7B6A64;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#F5ECE4;">
          <tr>
            <td style="text-align:center;padding-bottom:18px;">
              <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#9A847D;font-family:Arial,sans-serif;">
                New Portfolio Inquiry
              </div>
            </td>
          </tr>
          <tr>
            <td style="text-align:center;padding-bottom:8px;">
              <h1 style="margin:0;font-style:italic;font-weight:400;font-size:46px;line-height:1.1;color:#7D443B;">
                New message!
              </h1>
            </td>
          </tr>
          <tr>
            <td style="text-align:center;padding:12px 0 22px;">
              <svg width="36" height="20" viewBox="0 0 36 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M18 10C14.5 5.5 7.5 3.5 5.5 8.5C3.5 13.5 11.5 15.5 18 10ZM18 10C21.5 5.5 28.5 3.5 30.5 8.5C32.5 13.5 24.5 15.5 18 10Z" stroke="#C99E93" stroke-width="1.4"/>
                <circle cx="18" cy="10" r="2.2" fill="#C99E93"/>
              </svg>
            </td>
          </tr>
          <tr>
            <td style="text-align:center;padding-bottom:26px;font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:#7B6A64;">
              <p style="margin:0 0 6px;"><strong style="color:#7D443B;font-weight:600;">From:</strong> ${escapeHtml(name)}</p>
              <p style="margin:0;"><strong style="color:#7D443B;font-weight:600;">Email:</strong> ${escapeHtml(email)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 24px;border-top:1px solid #E3D2C8;border-bottom:1px solid #E3D2C8;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.8;color:#5C4A44;white-space:pre-line;text-align:center;">
${escapeHtml(message)}
            </td>
          </tr>
          <tr>
            <td style="text-align:center;padding-top:30px;">
              <a href="mailto:${encodeURIComponent(email)}" style="display:inline-block;padding:13px 30px;border-radius:999px;background:#3D231F;color:#F5ECE4;text-decoration:none;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">
                Reply to ${escapeHtml(name)}
              </a>
            </td>
          </tr>
        </table>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL],
      replyTo: email,
      subject: `New message from ${name}`,
      html,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
