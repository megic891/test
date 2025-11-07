import * as nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, text: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'xmmegic@gmail.com', 
      pass: 'hnof bwrr xzbp avir',    
    },
  });

  await transporter.sendMail({
    from: 'xmmegic@gmail.com',
    to,
    subject,
    text,
  });
}