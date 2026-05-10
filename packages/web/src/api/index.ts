import { Hono } from 'hono';
import { cors } from "hono/cors";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const app = new Hono()
  .basePath('api')
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true }))
  .get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }))
  .get('/health', (c) => c.json({ status: 'ok' }))
  .post('/contact', async (c) => {
    try {
      const body = await c.req.json();
      const { name, company, email, country, projectType, productInterest, message } = body;

      if (!name || !email) {
        return c.json({ error: 'Name and email are required' }, 400);
      }

      await resend.emails.send({
        from: 'Handycor Contact <onboarding@resend.dev>',
        to: ['info@handycor.store'],
        replyTo: email,
        subject: `New B2B Inquiry from ${name}${company ? ` — ${company}` : ''}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
            <h2 style="color: #1F1F1F; margin-bottom: 24px;">New B2B Proposal Request</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #6D6A64; width: 160px;"><strong>Name</strong></td><td style="padding: 8px 0;">${name}</td></tr>
              ${company ? `<tr><td style="padding: 8px 0; color: #6D6A64;"><strong>Company</strong></td><td style="padding: 8px 0;">${company}</td></tr>` : ''}
              <tr><td style="padding: 8px 0; color: #6D6A64;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
              ${country ? `<tr><td style="padding: 8px 0; color: #6D6A64;"><strong>Location</strong></td><td style="padding: 8px 0;">${country}</td></tr>` : ''}
              ${projectType ? `<tr><td style="padding: 8px 0; color: #6D6A64;"><strong>Project Type</strong></td><td style="padding: 8px 0;">${projectType}</td></tr>` : ''}
              ${productInterest ? `<tr><td style="padding: 8px 0; color: #6D6A64;"><strong>Product Interest</strong></td><td style="padding: 8px 0;">${productInterest}</td></tr>` : ''}
            </table>
            ${message ? `<div style="margin-top: 24px; padding: 16px; background: #FAF7F1; border-radius: 8px;"><strong>Message:</strong><p style="margin: 8px 0 0; color: #4A4744;">${message.replace(/\n/g, '<br>')}</p></div>` : ''}
            <hr style="margin: 32px 0; border: none; border-top: 1px solid #E5DED2;">
            <p style="color: #9D9992; font-size: 13px;">Sent from handycor.store contact form</p>
          </div>
        `,
      });

      return c.json({ success: true });
    } catch (err) {
      console.error('Contact form error:', err);
      return c.json({ error: 'Failed to send email' }, 500);
    }
  });

export type AppType = typeof app;
export default app;
