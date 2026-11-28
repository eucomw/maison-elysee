import nodemailer from 'nodemailer';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Método não permitido.' })
    };
  }

  try {
    const { name, email, subject, message, website } =
  JSON.parse(event.body);

if (website) {
  return {
    statusCode: 400,
    body: JSON.stringify({
      message: 'Solicitação inválida.'
    })
  };
}

    if (!name || !email || !subject || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Preencha todos os campos.' })
      };
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: `"Maison Élysée" <${process.env.SMTP_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `Maison Élysée - ${subject}`,
      text: `
Nome: ${name}
E-mail: ${email}
Assunto: ${subject}

Mensagem:
${message}
      `
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Mensagem enviada com sucesso!'
      })
    };

  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Não foi possível enviar a mensagem.'
      })
    };
  }
};