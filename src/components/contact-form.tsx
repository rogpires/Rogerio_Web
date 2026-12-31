"use client";

import { useState } from "react";

const field =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 outline-none transition focus:border-accent";

/** No backend: opens the visitor's e-mail client with the message filled in. */
export function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = String(data.get("subject") ?? "") || "Contato pelo site";
    const body = `${data.get("message") ?? ""}\n\n— ${name} (${data.get("email") ?? ""})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-muted">
          Nome
          <input name="name" required className={field} placeholder="Seu nome" />
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          E-mail
          <input name="email" type="email" required className={field} placeholder="voce@empresa.com" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm text-muted">
        Assunto
        <input name="subject" className={field} placeholder="Sobre o que quer conversar?" />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        Mensagem
        <textarea name="message" required rows={5} className={field} placeholder="Escreva sua mensagem" />
      </label>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-background transition hover:brightness-110"
        >
          Enviar mensagem
        </button>
        {sent && (
          <p className="text-sm text-muted" role="status">
            Abrimos seu app de e-mail com a mensagem pronta.
          </p>
        )}
      </div>
    </form>
  );
}
