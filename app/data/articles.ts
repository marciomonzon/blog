export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: string;
  introduction: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const articles: Article[] = [
  {
    slug: "simplicidad-en-software",
    title: "Menos capas, más claridad: diseñar sistemas simples",
    description:
      "La simplicidad no es escribir menos código. Es reducir las sorpresas y hacer que el sistema sea fácil de entender.",
    category: "Ingeniería",
    date: "2026-12-18",
    readingTime: "6 min",
    introduction:
      "A medida que un proyecto crece, es tentador responder a cada problema con otra capa, otra configuración o una nueva abstracción. A veces hace falta. Muchas veces, solo estamos moviendo la complejidad de lugar.",
    sections: [
      {
        heading: "La complejidad no desaparece",
        paragraphs: [
          "Cada decisión agrega conceptos que alguien tendrá que aprender, mantener y explicar. Una interfaz genérica puede ahorrar unas líneas hoy y convertirse en una pequeña plataforma interna que nadie sabe cómo cambiar mañana.",
          "Por eso conviene preguntar qué problema concreto resuelve cada pieza. Si la respuesta es «quizá la necesitemos después», todavía no es una necesidad del sistema.",
        ],
      },
      {
        heading: "Optimiza para quien lo va a leer",
        paragraphs: [
          "El código se escribe una vez y se lee muchas. Nombres precisos, módulos con responsabilidades reconocibles y flujos explícitos suelen ser una mejor inversión que una abstracción ingeniosa.",
          "Una regla útil: si para usar un componente hay que conocer sus excepciones y su configuración interna, quizá el componente no esté simplificando el trabajo.",
        ],
      },
      {
        heading: "Deja que el problema pida la abstracción",
        paragraphs: [
          "Cuando dos partes del producto realmente comparten una regla, extraerla puede aclarar el diseño. Esperar hasta conocer el segundo caso ayuda a descubrir qué es común y qué solo parecía parecido.",
          "La simplicidad no es una meta estética. Es una forma de mantener opciones abiertas y hacer que el siguiente cambio cueste menos.",
        ],
      },
    ],
  },
  {
    slug: "decisiones-de-arquitectura",
    title: "Las decisiones pequeñas también son arquitectura",
    description:
      "No toda decisión importante se toma en un diagrama. Los nombres, límites y convenciones de hoy condicionan el producto de mañana.",
    category: "Diseño",
    date: "2026-11-26",
    readingTime: "5 min",
    introduction:
      "La palabra arquitectura suele evocar diagramas grandes y decisiones irreversibles. Sin embargo, la arquitectura de un producto también se forma con cientos de elecciones pequeñas que repetimos cada día.",
    sections: [
      {
        heading: "Los límites aparecen en el trabajo diario",
        paragraphs: [
          "Decidir dónde termina un módulo, quién es responsable de validar una regla o qué información cruza una interfaz define cómo puede evolucionar cada parte.",
          "Cuando esos límites son explícitos, los equipos pueden cambiar una pieza sin tener que reconstruir mentalmente todo el sistema.",
        ],
      },
      {
        heading: "Las convenciones son decisiones compartidas",
        paragraphs: [
          "Una convención clara evita que cada persona resuelva el mismo problema de una forma distinta. No necesita ser perfecta: necesita ser fácil de encontrar y razonable para los casos habituales.",
          "Documenta el porqué cuando la elección no sea obvia. El contexto envejece más rápido que el código y es lo primero que se pierde cuando cambia el equipo.",
        ],
      },
      {
        heading: "Haz visibles los compromisos",
        paragraphs: [
          "Toda decisión favorece algo y deja otra cosa en segundo plano. Nombrar ese intercambio permite revisar la elección cuando cambian las condiciones, sin convertir cada discusión en una cuestión de gustos.",
          "La arquitectura útil no se impone desde lejos: ayuda a que las decisiones cotidianas sean coherentes.",
        ],
      },
    ],
  },
  {
    slug: "preguntas-para-una-api",
    title: "Una buena API empieza con buenas preguntas",
    description:
      "Antes de elegir endpoints y formatos, entiende quién usa la interfaz, qué intenta conseguir y qué errores necesita resolver.",
    category: "Producto",
    date: "2026-10-09",
    readingTime: "4 min",
    introduction:
      "Es fácil empezar una API dibujando rutas. Pero una interfaz no es una colección de URLs: es un acuerdo entre quien ofrece una capacidad y quien necesita usarla.",
    sections: [
      {
        heading: "Empieza por la tarea",
        paragraphs: [
          "¿Qué intenta completar la persona que consume la API? ¿Qué información ya conoce? ¿Qué necesita decidir después de cada respuesta? Estas preguntas dan forma a un contrato más útil que una lista de recursos aislados.",
        ],
      },
      {
        heading: "Los errores también forman parte del contrato",
        paragraphs: [
          "Una respuesta de error debería permitir que el consumidor entienda qué ocurrió y qué puede hacer. Los estados ambiguos y los mensajes que solo sirven para depurar trasladan el coste a quienes integran el sistema.",
          "Define qué significa cada error relevante y mantenlo estable. Un contrato predecible reduce acoplamiento y facilita evolucionar la implementación.",
        ],
      },
      {
        heading: "Diseña para el cambio",
        paragraphs: [
          "Una API clara no predice todas las necesidades futuras, pero evita sorpresas innecesarias. Los nombres consistentes, los formatos explícitos y una política de compatibilidad ayudan a que el cambio sea gradual.",
          "La mejor primera versión es la que resuelve bien una tarea real y deja espacio para aprender de su uso.",
        ],
      },
    ],
  },
];

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
