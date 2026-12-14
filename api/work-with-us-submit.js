import { applicationConfirmation } from '../lib/confirmation-emails.js';
import { readSubmission, sendSubmission } from '../lib/forms.js';

function applicationResult(message) {
  const query = new URLSearchParams({ msg: message });
  return new Response(null, { status: 303, headers: { Location: '/?' + query } });
}

export async function POST(request) {
  const failure = 'Failed to submit application';
  const submission = await readSubmission(request, 'application');
  if (!submission) return applicationResult(failure);

  const { name, email, role, other_role, resume_link, portfolio_link, additional_info, consent } = submission;
  try {
    await sendSubmission('application', {
      email,
      subject: 'New Application from ' + name.replace(/[\r\n]+/g, ' '),
      text: `New 'Work With Us' Application

Full Name: ${name}
Email: ${email}
Role of Interest: ${role}
Other Role: ${other_role || 'N/A'}
Resume: ${resume_link}
Portfolio: ${portfolio_link || 'N/A'}
Additional Info: ${additional_info || 'N/A'}
Consent: ${consent}`,
      confirmationSubject: "We've received your application — Soluto",
      html: applicationConfirmation({ name, role: role === 'Other' ? other_role || role : role }),
    });
    return applicationResult('Application submitted successfully');
  } catch (error) {
    console.error('Application submission failed:', error.message);
    return applicationResult(failure);
  }
}
