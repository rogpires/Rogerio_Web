# Portfólio — Rogério Pires

Site pessoal em Next.js + Tailwind CSS, pronto para publicar na Vercel.

## Editar o conteúdo

Todo o texto do site fica em **`src/data/profile.ts`**. Troque o que estiver marcado com `TODO`.

- Foto: coloque em `public/foto.jpg` e defina `photo: "/foto.jpg"`.
- Currículo: coloque em `public/curriculo.pdf` e defina `resume: "/curriculo.pdf"`.

## Rodar localmente

```bash
npm install
npm run dev   # http://localhost:3000
```

## Publicar na Vercel

1. Envie este repositório para o GitHub.
2. Em https://vercel.com/new, importe o repositório (a Vercel detecta Next.js sozinha) e clique em **Deploy**.
3. Em Settings → Domains, dá para trocar o endereço para algo como `rogerio-pires.vercel.app`.
