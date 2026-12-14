import { escapeHtml } from './html.js';

export function consultationConfirmation({name, service, date, time_slot}) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:#000000;padding:32px 40px;text-align:center;">
            <a href="https://soluto.in" style="display:block;text-decoration:none;">
              <img src="https://soluto.in/static/img/soluto-logo.webp" alt="Soluto" width="140" style="display:block;margin:0 auto 10px;max-width:140px;">
            </a>
            <p style="margin:0;color:rgba(255,255,255,0.65);font-size:12px;letter-spacing:1px;">Building Better Brands, Smarter</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:40px 40px 28px;">
            <p style="margin:0 0 6px;font-size:22px;font-weight:700;color:#111827;">Hi ${escapeHtml(name)},</p>
            <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.7;">
              Thank you for booking a free consultation with us. We've received your request and our team will reach out within
              <strong style="color:#036dda;">24 hours</strong> via <strong style="color:#111827;">email or WhatsApp</strong>.
            </p>

            <!-- Summary card -->
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f7ff;border-radius:10px;margin-bottom:28px;">
              <tr><td style="padding:24px 28px;">
                <p style="margin:0 0 14px;font-size:12px;font-weight:700;color:#036dda;text-transform:uppercase;letter-spacing:1px;">Consultation Details</p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:7px 0;font-size:14px;color:#9ca3af;width:42%;">Service</td>
                    <td style="padding:7px 0;font-size:14px;color:#111827;font-weight:600;">${escapeHtml(service)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;font-size:14px;color:#9ca3af;border-top:1px solid #dbeafe;">Preferred Date</td>
                    <td style="padding:7px 0;font-size:14px;color:#111827;font-weight:600;border-top:1px solid #dbeafe;">${escapeHtml(date)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;font-size:14px;color:#9ca3af;border-top:1px solid #dbeafe;">Preferred Time</td>
                    <td style="padding:7px 0;font-size:14px;color:#111827;font-weight:600;border-top:1px solid #dbeafe;">${escapeHtml(time_slot)}</td>
                  </tr>
                </table>
              </td></tr>
            </table>

            <p style="margin:0 0 28px;font-size:15px;color:#6b7280;line-height:1.7;">
              Have an urgent query? Use our
              <a href="https://soluto.in/#contact" style="color:#036dda;text-decoration:none;font-weight:600;">contact form</a>.
            </p>

            <p style="margin:0;font-size:15px;color:#111827;line-height:1.7;">
              Talk soon,<br>
              <strong>The Soluto Team</strong>
            </p>
          </td>
        </tr>

        <!-- Divider -->
        <tr><td style="padding:0 40px;"><hr style="border:none;border-top:1px solid #f3f4f6;margin:0;"></td></tr>

        <!-- Footer -->
        <tr>
          <td style="padding:24px 40px;text-align:center;">
            <p style="margin:0 0 4px;font-size:12px;color:#9ca3af;">This is an automated email — please do not reply to this message.</p>
            <p style="margin:0;font-size:12px;color:#9ca3af;">For queries use our <a href="https://soluto.in/#contact" style="color:#036dda;text-decoration:none;">contact form</a></p>
            <p style="margin:12px 0 0;font-size:11px;color:#d1d5db;">&copy; 2026 Soluto. All rights reserved.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function applicationConfirmation({name, role}) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:#000000;padding:32px 40px;text-align:center;">
            <a href="https://soluto.in" style="display:block;text-decoration:none;">
              <img src="https://soluto.in/static/img/soluto-logo.webp" alt="Soluto" width="140" style="display:block;margin:0 auto 10px;max-width:140px;">
            </a>
            <p style="margin:0;color:rgba(255,255,255,0.65);font-size:12px;letter-spacing:1px;">Building Better Brands, Smarter</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:40px 40px 28px;">
            <p style="margin:0 0 6px;font-size:22px;font-weight:700;color:#111827;">Hi ${escapeHtml(name)},</p>
            <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.7;">
              Thank you for your interest in joining Soluto! We've received your application and will review it carefully.
              Our team will get back to you within <strong style="color:#036dda;">24 hours</strong> via <strong style="color:#111827;">email or WhatsApp</strong>.
            </p>

            <!-- Summary card -->
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f7ff;border-radius:10px;margin-bottom:28px;">
              <tr><td style="padding:24px 28px;">
                <p style="margin:0 0 14px;font-size:12px;font-weight:700;color:#036dda;text-transform:uppercase;letter-spacing:1px;">Application Details</p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:7px 0;font-size:14px;color:#9ca3af;width:42%;">Role Applied</td>
                    <td style="padding:7px 0;font-size:14px;color:#111827;font-weight:600;">${escapeHtml(role)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;font-size:14px;color:#9ca3af;border-top:1px solid #dbeafe;">Status</td>
                    <td style="padding:7px 0;font-size:14px;color:#036dda;font-weight:600;border-top:1px solid #dbeafe;">Under Review</td>
                  </tr>
                </table>
              </td></tr>
            </table>

            <p style="margin:0 0 28px;font-size:15px;color:#6b7280;line-height:1.7;">
              Have questions? Use our
              <a href="https://soluto.in/#contact" style="color:#036dda;text-decoration:none;font-weight:600;">contact form</a>.
            </p>

            <p style="margin:0;font-size:15px;color:#111827;line-height:1.7;">
              Excited to potentially have you on board,<br>
              <strong>The Soluto Team</strong>
            </p>
          </td>
        </tr>

        <!-- Divider -->
        <tr><td style="padding:0 40px;"><hr style="border:none;border-top:1px solid #f3f4f6;margin:0;"></td></tr>

        <!-- Footer -->
        <tr>
          <td style="padding:24px 40px;text-align:center;">
            <p style="margin:0 0 4px;font-size:12px;color:#9ca3af;">This is an automated email — please do not reply to this message.</p>
            <p style="margin:0;font-size:12px;color:#9ca3af;">For queries use our <a href="https://soluto.in/#contact" style="color:#036dda;text-decoration:none;">contact form</a></p>
            <p style="margin:12px 0 0;font-size:11px;color:#d1d5db;">&copy; 2025 Soluto. All rights reserved.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
