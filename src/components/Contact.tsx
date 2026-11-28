import { useState } from 'react'
import type { FormEvent } from 'react'
import '../styles/contact.css'

export default function Contact() {
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [success, setSuccess] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        setSending(true);
        setFeedback('');

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Erro no envio');
            }

            setSuccess(true);
            setFeedback('Mensagem enviada com sucesso!');
            form.reset();

        } catch {
            setSuccess(false);
            setFeedback('Não foi possível enviar. Tente novamente.');

        } finally {
            setSending(false);
        }
    }

    return (
        <section id="contact" className="py-xl">
            <div className="container even-columns contact-content">

                <div className="contact-text">
                    <span>PARLONS PARFUM</span>

                    <h2>Uma nova experiência começa aqui.</h2>

                    <p>
                        Tem dúvidas sobre nossas fragrâncias ou planos?
                        Nossa equipe está à disposição para ajudar você
                        a descobrir sua próxima assinatura olfativa.
                    </p>

                    <div className="contact-info">
                        <h3>Maison Élysée</h3>
                        <p>Parfumerie de Niche</p>
                        <p>Cascavel, Paraná — Brasil</p>
                        <p>Segunda a sexta, das 9h às 18h.</p>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>

                    <h3>Entre em contato</h3>

                    <div hidden aria-hidden="true">
                        <input
                            type="text"
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="name">Nome completo</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Seu nome"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Seu melhor e-mail"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Assunto</label>
                        <select id="subject" name="subject" required>
                            <option value="">Selecione um assunto</option>
                            <option value="Découverte">Plano Découverte</option>
                            <option value="Exclusif">Plano Exclusif</option>
                            <option value="Privé">Plano Privé</option>
                            <option value="Dúvidas">Dúvidas gerais</option>
                            <option value="Outros">Outros assuntos</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Mensagem</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Como podemos ajudar?"
                            rows={5}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={sending}
                    >
                        {sending ? 'Enviando...' : 'Enviar mensagem'}
                    </button>

                    {feedback && (
                        <p
                            role="status"
                            className={success ? 'form-success' : 'form-error'}
                        >
                            {feedback}
                        </p>
                    )}

                </form>

            </div>
        </section>
    );
}