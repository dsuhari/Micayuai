import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

export interface ContactEmailParams {
  name: string;
  email: string;
  company?: string | null;
  message: string;
}

export async function sendContactEmail(params: ContactEmailParams): Promise<boolean> {
  try {
    const emailBody = `
New Course Enrollment Inquiry

Name: ${params.name}
Email: ${params.email}
${params.company ? `Company: ${params.company}` : ''}

Message:
${params.message}

---
This email was sent from the DatarcAde.ai course enrollment form.
    `.trim();

    await mailService.send({
      to: 'd.suhari@icloud.com',
      from: 'noreply@datarcade.ai', // This should be verified in SendGrid
      subject: `New Course Enrollment Inquiry from ${params.name}`,
      text: emailBody,
      html: emailBody.replace(/\n/g, '<br>')
    });

    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}