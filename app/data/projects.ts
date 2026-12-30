export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  contribution?: string;
};

export const projects: Project[] = [
  {
    title: "Revitalización de sistema GED",
    category: "Gestión documental",
    description:
      "Revitalización de un sistema de gestión electrónica de documentos (GED), combinando desarrollo de software y liderazgo de equipo.",
    technologies: ["C#", "ASP.NET", "JavaScript", "jQuery", "Oracle"],
    contribution: "Liderazgo de equipo",
  },
  {
    title: "Sistema para agronegocios",
    category: "Agronegocios",
    description:
      "Desarrollo de un sistema web para el sector de agronegocios con persistencia de datos en SQL Server.",
    technologies: ["C#", "ASP.NET", "SQL Server"],
  },
  {
    title: "Evolución de ERP y solución financiera",
    category: "ERP · Finanzas",
    description:
      "Mantenimiento y ajustes a un ERP desarrollado en Visual Basic. Posteriormente, desarrollo de una aplicación para el departamento financiero con C# y Windows Forms.",
    technologies: ["Visual Basic", "C#", "Windows Forms"],
  },
  {
    title: "Sistema para gestión inmobiliaria",
    category: "Sector inmobiliario",
    description:
      "Sistema inmobiliario desarrollado con C# y ASP.NET Core, con acceso a datos mediante Dapper y Oracle.",
    technologies: ["C#", "ASP.NET Core", "Dapper", "Oracle"],
    contribution: "Tech Lead · Scrum Master",
  },
  {
    title: "Modernización de aplicaciones",
    category: "Modernización · Cloud",
    description:
      "Participé en iniciativas de modernización con C#, ASP.NET Core y SQL Server, incluyendo una solución en Azure y otra basada en Clean Architecture. Fui Tech Lead en dos proyectos, Scrum Master y lideré equipos multiculturales.",
    technologies: ["C#", "ASP.NET Core", "SQL Server", "Azure", "Clean Architecture"],
    contribution: "Tech Lead · Scrum Master · Equipos multiculturales",
  },
  {
    title: "Desarrollo para banco digital",
    category: "Banco Digital",
    description:
      "Participé como desarrollador en equipos de un banco digital, incluido el equipo antifraude, dentro de una plataforma basada en microservicios.",
    technologies: ["C#", "ASP.NET", "Node.js", "Redis", "Kafka", "Microservicios"],
    contribution: "Desarrollador · equipo antifraude",
  },
];
