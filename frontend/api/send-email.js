import emailjs from '@emailjs/nodejs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { name, email, message } = req.body;

  try {
    const result = await emailjs.send(
      process.env.EMAILJS_SERVICE_ID,
      process.env.EMAILJS_TEMPLATE_ID,
      { name, email, message },
      {
        publicKey: process.env.EMAILJS_PUBLIC_KEY,
        privateKey: process.env.EMAILJS_PRIVATE_KEY,
      }
    );

    return res.status(200).json({ success: true, result });
  } catch (err) {
    console.error('EmailJS Error:', err); // Esto ya está
    return res.status(500).json({
      success: false,
      error: err.message,
      debug: err // 🔍 <--- Esto mostrará más detalle en Postman o la consola del navegador
    });
  }
}
