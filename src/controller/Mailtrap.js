import { sendMail } from "../services/Mailtrap.js";

export const sendTestMail = async (req, res) => {
  const { name, email } = req.body;

  try {
    await sendMail({
      to: email,
      subject: 'Welcome to our app!',
      text: `Hi ${name}, welcome aboard.`,
      html: `<p><strong>Hi${name}</strong>, welcome to our application!!!</p>`,
    });

    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send email' });
  }
};
