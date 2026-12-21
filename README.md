# Kickboxing San Javier

La [web del club](https://sergiomoralesjorquera.github.io/Kickboxing-San-Javier/) se publica desde `main`. Al subir cambios, [GitHub Actions](https://github.com/SergioMoralesJorquera/Kickboxing-San-Javier/actions/workflows/pages.yml) compila la web y publica el contenido estático de `out/`.

Para trabajar en local ejecuta `npm ci` y luego `npm run dev`. La web se abre en [localhost:3000](http://localhost:3000) y el panel de Sanity en [localhost:3000/studio](http://localhost:3000/studio).

GitHub Pages usa los datos de Sanity disponibles al compilar. Para actualizar solo el contenido, abre **Actions → Publicar en GitHub Pages → Run workflow** y elige `main`. El flujo excluye el panel de Sanity y configura el prefijo de las rutas públicas mediante `NEXT_PUBLIC_BASE_PATH`.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
