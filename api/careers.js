import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { name, email, phone, position, linkedin, portfolio, message } = req.body || {};

  if (!name || !email || !position || !message) {
    return res.status(422).json({ ok: false, error: 'Missing required fields' });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"MOLLIS AI System" <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.CONTACT_EMAIL,
      subject: `New Application: ${position} - ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nPosition: ${position}\nLinkedIn: ${linkedin || 'N/A'}\nPortfolio: ${portfolio || 'N/A'}\n\nCover Letter / Message:\n${message}`,
    });
    
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Mail sending failed:', error);
    res.status(500).json({ ok: false, error: 'Could not send mail' });
  }
}
