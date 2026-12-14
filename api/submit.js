import { consultationConfirmation } from '../lib/confirmation-emails.js';
import { readSubmission, sendSubmission } from '../lib/forms.js';

export async function POST(request) {
  const submission = await readSubmission(request, 'consultation');
  if (!submission) {
    return Response.json({ status: 'error', message: 'Please check your consultation details and try again.' }, { status: 400 });
  }

  const { name, email, phone, service, date, time_slot, message } = submission;
  try {
    await sendSubmission('consultation', {
      email,
      subject: 'New Consultation Request',
      text: `You have a new consultation request:

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Preferred Date: ${date}
Preferred Time Slot: ${time_slot}

Message:
${message}`,
      confirmationSubject: "We've received your consultation request — Soluto",
      html: consultationConfirmation(submission),
    });
    return Response.json({ status: 'success', message: 'Request sent via email!' });
  } catch (error) {
    console.error('Consultation submission failed:', error.message);
    return Response.json({
      status: 'error',
      message: 'Your request could not be sent. Please try again.',
    }, { status: 502 });
  }
}
