const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    return res.end();
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ message: 'Method Not Allowed' }));
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) {}
  } else if (Buffer.isBuffer(body)) {
    try { body = JSON.parse(body.toString()); } catch (e) {}
  } else if (!body) {
    // If body is completely undefined (Vercel didn't parse it), we should read it from stream
    return new Promise((resolve) => {
      let data = '';
      req.on('data', chunk => { data += chunk; });
      req.on('end', async () => {
        try { body = JSON.parse(data); } catch (e) { body = {}; }
        await handleContact(body, res, resolve);
      });
    });
  }
  
  return await handleContact(body, res, () => {});
};

async function handleContact(body, res, resolve) {
  const { name, email, message } = body || {};
  console.log(`New Inquiry: ${name} (${email}): ${message}`);

  if (!email || !email.includes('@')) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: "A valid email address is required." }));
    return resolve();
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'sominenivenkatarajesh@gmail.com',
      pass: 'cofo hilt sioa rgkd'
    }
  });

  // 1. Notification email to the portfolio owner (Rajesh)
  const ownerMailOptions = {
    from: `"Portfolio Contact Form" <sominenivenkatarajesh@gmail.com>`,
    replyTo: email,
    to: 'sominenivenkatarajesh@gmail.com',
    subject: `Portfolio Inquiry from ${name || 'Visitor'} (${email})`,
    text: `You have received a new message from your portfolio website contact form.\n\nName: ${name || 'N/A'}\nEmail: ${email}\n\nMessage:\n${message || 'No message content'}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #222; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #ff1a1a; margin-top: 0;">New Portfolio Inquiry</h2>
        <p><strong>Sender Name:</strong> ${name || 'N/A'}</p>
        <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Message:</strong></p>
        <div style="background: #f8f9fa; padding: 14px; border-left: 4px solid #ff1a1a; border-radius: 4px; white-space: pre-wrap; font-family: monospace; font-size: 14px; line-height: 1.6;">${message || 'No message content'}</div>
        <p style="margin-top: 20px; font-size: 13px; color: #777;">Click Reply in your email client to respond directly to ${name || 'the sender'}.</p>
      </div>
    `
  };

  // 2. Polite & Professional Confirmation Auto-Reply to the Sender (HR, Recruiter, Client, Company)
  const senderDisplayName = name && name.trim() ? name.trim() : 'there';
  const senderMailOptions = {
    from: `"Somineni Venkata Rajesh" <sominenivenkatarajesh@gmail.com>`,
    to: email,
    subject: `Thank you for reaching out, ${senderDisplayName} | Somineni Venkata Rajesh`,
    text: `Dear ${senderDisplayName},\n\nThank you for getting in touch through my portfolio website!\n\nI have received your message and truly appreciate your interest in connecting. Whether you are an HR professional, recruiter, company representative, or collaborator discussing full-stack engineering opportunities, I will review your inquiry and connect with you as soon as possible.\n\nSummary of your message:\n----------------------------------------\n${message || 'No message provided'}\n----------------------------------------\n\nIn the meantime, feel free to inspect my project repositories, verify my technical credentials, or connect with me directly:\n• LinkedIn: https://linkedin.com/in/somineni-venkat-rajesh\n• GitHub: https://github.com/sominenivenkatarajesh\n• Direct Email: sominenivenkatarajesh@gmail.com\n\nBest regards,\nSomineni Venkata Rajesh\nFull-Stack Web Developer & Software Engineer\nB.Tech Computer Science & Engineering`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; border: 1px solid #e5e7eb; border-radius: 8px; background-color: #ffffff; color: #1f2937;">
        <div style="border-bottom: 2px solid #ff1a1a; padding-bottom: 14px; margin-bottom: 20px;">
          <h2 style="margin: 0; color: #111827; font-size: 20px; font-weight: 700;">Somineni Venkata Rajesh</h2>
          <p style="margin: 4px 0 0; color: #6b7280; font-size: 13px;">Full-Stack Web Developer & Software Engineer</p>
        </div>

        <p style="font-size: 15px; line-height: 1.6; margin-bottom: 14px;">
          Dear <strong>${senderDisplayName}</strong>,
        </p>

        <p style="font-size: 15px; line-height: 1.6; margin-bottom: 14px;">
          Thank you for reaching out through my portfolio website!
        </p>

        <p style="font-size: 15px; line-height: 1.6; margin-bottom: 16px;">
          I have received your message and truly appreciate your interest in connecting. Whether you are an HR professional, recruiter, company representative, or collaborator discussing software engineering roles, I will review your inquiry and connect with you as soon as possible.
        </p>

        <div style="background-color: #f9fafb; border-left: 4px solid #ff1a1a; padding: 14px 16px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0 0 6px; font-weight: 600; font-size: 12px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em;">Your Message Summary:</p>
          <p style="margin: 0; font-size: 14px; color: #374151; white-space: pre-wrap; line-height: 1.5;">${message || 'No message provided'}</p>
        </div>

        <p style="font-size: 14px; line-height: 1.6; color: #4b5563; margin-bottom: 12px;">
          In the meantime, feel free to inspect my project repositories, verify my technical credentials, or connect with me directly:
        </p>

        <ul style="font-size: 14px; line-height: 1.8; color: #374151; padding-left: 20px; margin-bottom: 24px;">
          <li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/somineni-venkat-rajesh" style="color: #ff1a1a; text-decoration: none;">linkedin.com/in/somineni-venkat-rajesh</a></li>
          <li><strong>GitHub:</strong> <a href="https://github.com/sominenivenkatarajesh" style="color: #ff1a1a; text-decoration: none;">github.com/sominenivenkatarajesh</a></li>
          <li><strong>Email:</strong> <a href="mailto:sominenivenkatarajesh@gmail.com" style="color: #ff1a1a; text-decoration: none;">sominenivenkatarajesh@gmail.com</a></li>
        </ul>

        <div style="padding-top: 18px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #6b7280;">
          <p style="margin: 0 0 4px; font-weight: 500;">Best regards,</p>
          <p style="margin: 0; font-weight: 700; color: #111827; font-size: 14px;">Somineni Venkata Rajesh</p>
          <p style="margin: 2px 0 0; color: #9ca3af; font-size: 12px;">B.Tech Computer Science & Engineering · Full-Stack Web Developer</p>
        </div>
      </div>
    `
  };

  try {
    // 1. Send notification to site owner
    await transporter.sendMail(ownerMailOptions);

    // 2. Send polite confirmation auto-reply to sender
    try {
      await transporter.sendMail(senderMailOptions);
    } catch (autoReplyErr) {
      console.warn("Auto-reply confirmation failed to send:", autoReplyErr);
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: true,
      message: `Thank you for reaching out, ${senderDisplayName}! Your message has been received, and a confirmation email has been sent to your inbox. I will connect with you soon.`
    }));
  } catch (error) {
    console.error("Error sending email:", error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: "Failed to send email. Please contact sominenivenkatarajesh@gmail.com directly." }));
  }
  resolve();
}
