export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "Código en claro",
    category: "Blog personal · En desarrollo",
    description:
      "Un espacio editorial para compartir ideas sobre ingeniería, diseño de producto y desarrollo de software.",
    technologies: ["Next.js", "Tailwind CSS", "GitHub Pages"],
    featured: true,
  },
  {
    title: "Tu próximo proyecto",
    category: "Ficha editable",
    description:
      "Añade aquí el reto que resolviste, tu contribución y el resultado que conseguiste.",
    technologies: ["Tu rol", "Tecnologías", "Impacto"],
    featured: false,
  },
  {
    title: "Otro caso de estudio",
    category: "Ficha editable",
    description:
      "Presenta una segunda experiencia real con contexto, decisiones y aprendizajes.",
    technologies: ["Tu rol", "Tecnologías", "Impacto"],
    featured: false,
  },
];
