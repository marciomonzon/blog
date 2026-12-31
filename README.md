# 👋 Hola, soy Marcio Monzon

Bienvenido a mi portfolio y blog personal. Aquí comparto ideas sobre desarrollo
de software, arquitectura, diseño de sistemas y aprendizaje continuo.

Este proyecto está construido con **Next.js** y **Tailwind CSS**, y se publica
como sitio estático en GitHub Pages.

## ✍️ Conoce mi blog

Te invito a visitar y conocer mis artículos:

**🔗 [Mi blog](https://marciomonzon.github.io/blog)**

También puedes conectar conmigo en LinkedIn:

**💼 [Marcio Monzon en LinkedIn](https://www.linkedin.com/in/marcio-cm/)**

## 🚀 Desarrollo local

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para generar y revisar la
versión estática:

```bash
npm run build
npx serve out
```

## 🌐 Publicar en GitHub Pages

1. Sube el repositorio a GitHub en la rama `main`.
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions** como
   origen.
3. El flujo `.github/workflows/deploy.yml` construye el sitio y lo publica en
   cada push a `main`.

El flujo configura automáticamente la ruta del repositorio para sitios de
proyecto (`usuario.github.io/nombre-del-repo`). Para un sitio de usuario u
organización (`usuario.github.io`), se publica desde la raíz.

   Para usar un dominio personalizado, configura `NEXT_PUBLIC_SITE_URL` con la
   URL pública completa del sitio, por ejemplo
   `https://portfolio.example.com`. El valor también permite definir el dominio
   canónico y las URLs de sitemap fuera de GitHub Pages.

## 📝 Añadir un artículo

Edita `app/data/articles.ts` y agrega una entrada a `articles`, con un `slug`
único, fecha en formato `AAAA-MM-DD`, descripción, categoría y secciones. Los
artículos se generan como páginas HTML durante `npm run build`.

## 🧩 Añadir proyectos

Los proyectos se mantienen en `app/data/projects.ts`. Cada ficha incluye
contexto, tecnologías y, cuando se indicó, el rol desempeñado. Añade ahí nuevas
entradas siguiendo la estructura `Project`.

## ⚖️ Licencia y permisos

El código de este repositorio no está disponible bajo una licencia gratuita.
No puede utilizarse, copiarse, modificarse ni distribuirse sin autorización
previa.

Para publicar un artículo en este blog, es necesario consultarme primero.
