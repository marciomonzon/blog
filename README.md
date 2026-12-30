# Marcio Monzon

Portfolio y blog estático en español sobre desarrollo de software, diseño de
producto y aprendizaje continuo. Está construido con Next.js y Tailwind CSS, y
preparado para publicarse en GitHub Pages.

## Desarrollo local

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

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub en la rama `main`.
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions** como
   origen.
3. El flujo `.github/workflows/deploy.yml` construye el sitio y lo publica en
   cada push a `main`.

El flujo configura automáticamente la ruta del repositorio para sitios de
proyecto (`usuario.github.io/nombre-del-repo`). Para un sitio de usuario u
organización (`usuario.github.io`), se publica desde la raíz.

## Añadir un artículo

Edita `app/data/articles.ts` y agrega una entrada a `articles`, con un `slug`
único, fecha en formato `AAAA-MM-DD`, descripción, categoría y secciones. Los
artículos se generan como páginas HTML durante `npm run build`.

## Añadir proyectos

Edita `app/data/projects.ts` para cambiar las fichas de ejemplo por tus
proyectos reales. Para cada uno, incluye una descripción concreta, tu rol, las
tecnologías y, cuando corresponda, enlaces al demo o al repositorio. Las dos
fichas marcadas como editables son plantillas, no proyectos publicados.
