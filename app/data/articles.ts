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
    links?: {
      label: string;
      url: string;
    }[];
  }[];
};

export const articles: Article[] = [
  {
    slug: "frozen-dictionary-net-11-cache-en-memoria",
    title: "FrozenDictionary en .NET 11: cachés en memoria rápidas e inmutables",
    description:
      "Características de FrozenDictionary y su aplicación en escenarios de caché en memoria con .NET 11.",
    category: "Backend",
    date: "2026-12-31",
    readingTime: "4 min",
    introduction:
      "Estuve leyendo la documentación de FrozenDictionary para su utilización en .NET 11 y encontré características muy interesantes para su aplicación en escenarios de caché en memoria.",
    sections: [
      {
        heading: "FrozenDictionary y sus características",
        paragraphs: [
          "FrozenDictionary es una estructura de datos que ofrece excelentes características para escenarios donde necesitamos realizar búsquedas (lookup) con alto rendimiento.",
          "A continuación, comparto algunas de sus principales características:",
          "Inmutable: una vez creado, sus datos no pueden modificarse.",
          "Read-only: al ser inmutable, es una estructura de solo lectura.",
          "Alto rendimiento: ofrece un excelente rendimiento en operaciones de búsqueda (lookup).",
          "Costo de creación: su creación puede ser costosa, por lo que no es la mejor opción cuando necesitamos crear y reconstruir la estructura con mucha frecuencia.",
          "Sin embargo, cuando se utiliza repetidamente para realizar búsquedas, ofrece un rendimiento muy interesante.",
          "Ideal para el startup: resulta especialmente interesante cuando se crea durante el inicio de la aplicación y luego se reutiliza para realizar consultas.",
        ],
      },
      {
        heading: "FrozenDictionary aplicado a Memory Cache",
        paragraphs: [
          "El uso de FrozenDictionary puede ser una excelente alternativa para implementar cachés en memoria.",
          "Su principal ventaja en este escenario está relacionada con el rendimiento de las búsquedas y la posibilidad de mantener una estructura inmutable durante su utilización.",
          "Por ejemplo, podemos utilizar sus claves para localizar rápidamente los datos almacenados en memoria.",
          "También es importante considerar el ciclo de vida del caché: cargar los datos cuando sea necesario, invalidarlos cuando la fuente original sea actualizada y volver a cargarlos para mantener la información actualizada.",
          "Además, cuando trabajamos con operaciones concurrentes, podemos utilizar mecanismos como Semaphore para controlar el acceso a las operaciones de carga y actualización.",
        ],
      },
      {
        heading: "Conclusión",
        paragraphs: [
          "FrozenDictionary es una excelente opción para escenarios donde necesitamos realizar muchas operaciones de búsqueda y no necesitamos modificar constantemente la estructura de datos.",
          "Su costo de creación hace que sea especialmente interesante cuando se construye durante el startup de la aplicación y se reutiliza a lo largo de su ejecución.",
          "Para implementaciones de Memory Cache en .NET, puede ser una alternativa muy interesante, especialmente cuando buscamos un alto rendimiento en operaciones de lookup y acceso a los datos en tiempo real.",
        ],
      },
      {
        heading: "Referencia oficial",
        paragraphs: [
          "Documentación de Microsoft:",
        ],
        links: [
          {
            label: "FrozenDictionary<TKey, TValue> – .NET 11",
            url: "https://learn.microsoft.com/es-es/dotnet/api/system.collections.frozen.frozendictionary-2?view=net-11.0",
          },
        ],
      },
    ],
  },
  {
    slug: "memory-cache-en-net-alternativa-a-redis",
    title: "Memory Cache en .NET: una alternativa a Redis",
    description:
      "Una visión sobre el uso de caché en memoria en .NET, incluido FrozenDictionary, el control de concurrencia y la gestión de la actualización de los datos.",
    category: "Backend",
    date: "2026-12-31",
    readingTime: "5 min",
    introduction:
      "Cuando hablamos de estrategias de caché en aplicaciones .NET, Redis es una de las soluciones conocidas y utilizadas. Sin embargo, existe otro camino: trabajar con caché directamente en memoria, utilizando los recursos disponibles en .NET y C#. Esta opción puede ser interesante para proyectos que no pueden utilizar Redis, principalmente por cuestiones de costos o infraestructura.",
    sections: [
      {
        heading: "Redis o Memory Cache",
        paragraphs: [
          "Redis ofrece una estructura externa para almacenar y consultar datos en memoria.",
          "En cambio, una implementación de Memory Cache permite conservar los datos directamente en la memoria de la aplicación, sin depender de un servicio externo.",
          "A pesar de las diferencias de implementación, la idea principal sigue siendo la misma: almacenar información para evitar consultas innecesarias a la fuente de datos original.",
        ],
      },
      {
        heading: "Uso de FrozenDictionary",
        paragraphs: [
          "En una implementación de caché en memoria con .NET y C#, podemos utilizar FrozenDictionary para organizar los datos y realizar búsquedas mediante sus claves.",
          "En este escenario, las claves se utilizan para localizar la información almacenada directamente en memoria.",
          "FrozenDictionary es una alternativa interesante para esta estructura de consulta, teniendo en cuenta que el objetivo es trabajar con datos almacenados en memoria.",
        ],
      },
      {
        heading: "Control de concurrencia con Semaphore",
        paragraphs: [
          "Otro punto importante es el control de concurrencia.",
          "Para resolver este escenario, podemos utilizar Semaphore y controlar el acceso a las operaciones relacionadas con la caché.",
          "Esto requiere especial atención cuando varias solicitudes pueden intentar acceder a los datos o actualizarlos simultáneamente.",
        ],
      },
      {
        heading: "La gestión de la caché sigue siendo necesaria",
        paragraphs: [
          "Es importante entender que trabajar con caché en memoria no significa simplemente cargar los datos una vez y mantenerlos disponibles.",
          "También debe considerarse la misma lógica de gestión utilizada en una solución con Redis.",
          "Por ejemplo:",
          "- Cuando la caché esté vacía, los datos pueden cargarse desde la base de datos.",
          "- Cuando se produzca una actualización en la fuente original, será necesario invalidar o limpiar los datos almacenados en la caché.",
          "- Después de actualizar el origen, la caché debe cargarse nuevamente para disponer de la información actualizada.",
          "Es decir, independientemente de la tecnología utilizada, debemos pensar en cómo entran los datos en la caché, cómo se consultan y cómo se actualizan cuando la fuente original cambia.",
        ],
      },
      {
        heading: "Conclusión",
        paragraphs: [
          "Redis y Memory Cache son caminos diferentes para implementar estrategias de caché en aplicaciones .NET.",
          "Mientras Redis utiliza una infraestructura externa, Memory Cache permite trabajar directamente con los datos en la memoria de la aplicación.",
          "El uso de FrozenDictionary para gestionar claves y Semaphore para controlar la concurrencia son elementos que pueden formar parte de esta implementación.",
          "Sin embargo, elegir caché en memoria no elimina la necesidad de pensar en la gestión de los datos. El cargado, la actualización, la invalidación y la sincronización con la fuente original siguen siendo aspectos importantes.",
          "Para proyectos en los que Redis no sea viable, principalmente por cuestiones de costos, Memory Cache puede ser una alternativa a considerar.",
        ],
      },
    ],
  },
  {
    slug: "patrones-arquitectonicos-de-software",
    title: "Patrones arquitectónicos de software",
    description:
      "Una visión sobre patrones arquitectónicos de software, sus ventajas, desventajas y los contextos en los que pueden utilizarse.",
    category: "Arquitectura",
    date: "2024-01-03",
    readingTime: "11 min",
    introduction:
      "Este artículo aborda los conceptos y las características de algunos patrones arquitectónicos de software.",
    sections: [
      {
        heading: "Arquitectura de software",
        paragraphs: [
          "Al investigar en la literatura convencional o en fuentes digitales, es posible encontrar más de una definición sobre este tema.",
          "Según Valente, esta área se ocupa de un diseño de alto nivel cuyo objetivo es analizar los componentes o módulos.",
          "Es decir, la arquitectura de software observa el proyecto desde una perspectiva superior y se preocupa por crear los mejores componentes y definir su comunicación, alineando las necesidades técnicas con el negocio.",
          "Además, Valente señala que la arquitectura de software implica decisiones muy importantes para el proyecto y que, una vez tomadas, son difíciles de revertir.",
          "En las próximas secciones veremos diferentes patrones arquitectónicos y sus características.",
        ],
      },
      {
        heading: "Arquitectura en capas",
        paragraphs: [
          "Este patrón consiste en capas separadas de forma jerárquica, donde una depende de otra. En otras palabras, una capa superior realiza llamadas a una capa inferior.",
          "Un ejemplo muy común en el contexto digital es el protocolo HTTP. La jerarquía de este protocolo organiza las capas de forma clara.",
          "Cuando la capa HTTP transmite un mensaje, utiliza la capa de transporte llamada TCP. Esta divide el mensaje en segmentos y los transporta dentro de paquetes IP.",
        ],
      },
      {
        heading: "Ventajas de la arquitectura en capas",
        paragraphs: [
          "Según Valente, este patrón ofrece las siguientes ventajas:",
          "1. La complejidad se divide en capas.",
          "2. Las dependencias entre capas quedan mejor organizadas.",
          "3. La aplicación se vuelve más fácil de mantener y evolucionar.",
          "4. Las capas pueden reutilizarse.",
        ],
      },
      {
        heading: "Arquitectura de tres capas",
        paragraphs: [
          "Es uno de los patrones más comunes y se ha utilizado en muchos proyectos de software.",
          "Como indica su nombre, está formada por tres capas:",
          "Capa de presentación: puede ser una interfaz web, formularios o cualquier otra forma de interacción con el usuario.",
          "Capa de negocio: contiene las reglas del negocio.",
          "Capa de datos: se encarga de gestionar los datos de la aplicación y acceder a la base de datos.",
          "Este patrón ofrece las mismas ventajas que el patrón de arquitectura en capas explicado anteriormente.",
        ],
      },
      {
        heading: "Arquitectura Model View Controller (MVC)",
        paragraphs: [
          "Este patrón ya fue utilizado en el lenguaje SmallTalk-80, un lenguaje antiguo orientado a objetos.",
          "Es fácil de entender e implementar y se adapta muy bien a aplicaciones web, móviles o de escritorio.",
          "Microsoft adoptó este patrón en su framework ASP.NET MVC, comenzando por la versión 1 y finalizando con la versión 5. Hoy, los sistemas creados con él se consideran heredados, pero fueron muy populares en la comunidad .NET.",
          "MVC está formado por tres componentes:",
          "View: contiene todo lo que el usuario ve y con lo que interactúa.",
          "Controller: actúa como puente entre la View y la Model. Controla el flujo de datos entre ellas y actualiza los datos de la View.",
          "No todos los eventos son enviados por el Controller a la Model. En algunas situaciones, el propio Controller resuelve la lógica y devuelve el resultado a la View.",
          "Model: aquí se procesa la lógica de negocio. Es el núcleo de la aplicación y contiene las reglas del dominio y sus validaciones.",
        ],
      },
      {
        heading: "Ventajas de MVC",
        paragraphs: [
          "Es un patrón consolidado en muchos lenguajes de programación. Además de ASP.NET MVC, existen frameworks que lo implementaron de forma nativa.",
          "1. Como las capas están separadas por responsabilidades, es posible crear equipos especialistas por área.",
          "2. El desarrollo simultáneo permite que los equipos trabajen en funcionalidades de diferentes capas.",
          "3. Facilita las pruebas unitarias para validar las reglas de negocio en la capa Model.",
          "4. Facilita las pruebas de integración, ya que las responsabilidades están separadas entre las capas.",
          "5. Mantiene un acoplamiento bajo o saludable entre las capas.",
          "6. Facilita la reutilización.",
        ],
      },
      {
        heading: "Arquitectura de microservicios",
        paragraphs: [
          "Este es uno de los patrones más populares actualmente y se parece a SOA, Service Oriented Architecture.",
          "Su popularidad creció con su uso en grandes empresas que desarrollan proyectos con dominios complejos y amplios.",
          "Al tratarse de una arquitectura más compleja, requiere explicar más detalles para comprender sus características.",
          "A diferencia de un monolito, las aplicaciones basadas en microservicios están divididas en servicios independientes.",
          "Los servicios se separan según contextos delimitados. En un sistema de comercio electrónico, por ejemplo, pueden existir servicios para productos, inventario, carrito y envíos.",
          "Los servicios son independientes y, por lo tanto, su despliegue también lo es.",
          "Cada servicio puede tener su propia base de datos.",
          "La comunicación entre servicios suele realizarse mediante mensajería y de forma asincrónica.",
        ],
      },
      {
        heading: "Ventajas de los microservicios",
        paragraphs: [
          "Las características mencionadas ya representan grandes ventajas, pero existen otras que merecen destacarse:",
          "Flexibilidad para elegir la tecnología: cada servicio puede utilizar su propio lenguaje. Por ejemplo, un servicio puede escribirse en Java y otro en C#.",
          "Equipos especialistas por servicio: es posible crear equipos especializados en el negocio y la tecnología de cada servicio.",
          "Mayor cohesión y mejor acoplamiento: los servicios tienen responsabilidades definidas y dependencias organizadas.",
          "Facilidad de mantenimiento y mayor flexibilidad para evolucionar la aplicación.",
        ],
      },
      {
        heading: "Desventajas de los microservicios",
        paragraphs: [
          "Los microservicios no son una solución mágica y pueden ser muy complejos.",
          "Una comprensión incorrecta del dominio de negocio puede comprometer el diseño de la aplicación y hacer que su mantenimiento sea más complejo.",
          "El desarrollo puede exigir varios equipos y una gran cantidad de servicios, lo que aumenta la complejidad.",
          "Además de desarrollar, es necesario planificar la comunicación entre servicios, la seguridad y los registros. Esto puede implicar un CI/CD complejo y despliegues coordinados.",
        ],
      },
      {
        heading: "¿Cuándo no se recomiendan los microservicios?",
        paragraphs: [
          "Al evaluar las características y ventajas de este patrón, podría parecer que debe aplicarse cuanto antes en todos los proyectos. Sin embargo, no es una solución mágica.",
          "Debe realizarse un estudio técnico alineado con las necesidades del negocio para determinar si su aplicación es viable.",
          "Según Newman, conviene considerar los siguientes puntos:",
          "Dominio indefinido: falta claridad y los contextos delimitados no están definidos o están confusos. Esto dificulta la definición de los servicios.",
          "Los microservicios son complejos y exigen madurez organizativa. No deben adoptarse por intuición o mediante prueba y error; deben tener un objetivo claro.",
          "Por otro lado, los microservicios son apropiados para dominios complejos. Si el escenario es relativamente sencillo y un monolito puede resolverlo, no es necesario elegir el camino más difícil.",
        ],
      },
      {
        heading: "Arquitectura Publish / Subscribe",
        paragraphs: [
          "Es un patrón asincrónico de comunicación entre servicios que ganó notoriedad con el crecimiento de los microservicios, aunque ya se utilizaba en soluciones SOA.",
          "Se basa en mensajes, también conocidos como eventos, que transportan datos importantes para el funcionamiento de la aplicación.",
          "Este patrón trabaja de forma 1:N.",
          "El publisher es responsable de publicar el evento en el broker.",
          "Los subscribers son los servicios interesados en consumir ese evento.",
          "El broker recopila los mensajes, los almacena de forma inteligente y los envía a los suscriptores.",
          "Cuando un servicio se sustituye por otro o incorpora nuevos suscriptores, la comunicación puede mantenerse organizada sin acoplamiento directo entre todos los participantes.",
        ],
      },
      {
        heading: "Ventajas de Publish / Subscribe",
        paragraphs: [
          "Aunque los destinatarios estén desconectados, los mensajes esperan en el broker hasta que puedan recibirlos.",
          "Permite integrar de forma flexible servicios escritos en diferentes lenguajes de programación.",
          "Separar la comunicación de las aplicaciones hace que la arquitectura esté más organizada.",
          "Es posible reenviar mensajes si los servicios suscriptores presentan conexiones intermitentes o fallos.",
        ],
      },
      {
        heading: "Desventajas de Publish / Subscribe",
        paragraphs: [
          "Los mensajes mal formados pueden provocar fallos en los servicios suscriptores.",
          "Si no existe un mecanismo de seguridad adecuado, los mensajes pueden ser interceptados.",
        ],
      },
      {
        heading: "¿Cuándo utilizar Publish / Subscribe?",
        paragraphs: [
          "Es un patrón de comunicación específico para determinadas arquitecturas y no es una solución mágica.",
          "Conviene utilizarlo cuando un servicio necesita comunicarse con más de un servicio.",
          "Conviene utilizarlo cuando el contenido de los eventos resulta relevante para uno o más servicios.",
          "Conviene utilizarlo cuando no es necesaria una respuesta en tiempo real y la comunicación puede ser asincrónica.",
        ],
      },
      {
        heading: "Ejemplos de brokers",
        paragraphs: [
          "El broker es la aplicación que gestiona los eventos recibidos del publisher. Funciona como el motor de la operación.",
          "Algunos ejemplos disponibles son RabbitMQ, ActiveMQ, Redis y Apache Kafka.",
        ],
      },
      {
        heading: "Conclusión",
        paragraphs: [
          "Este artículo presentó algunos patrones arquitectónicos disponibles en el desarrollo de software.",
          "Como se indicó anteriormente, no existe una solución mágica y cada patrón tiene un propósito específico.",
        ],
      },
      {
        heading: "Referencias",
        paragraphs: [
          "Valente, Marco Tulio. Ingeniería de software moderna.",
          "Newman, Sam. Migrando sistemas monolíticos a microservicios.",
          "Microsoft. Patrón Publisher-Subscriber.",
          "ASP.NET MVC 5.",
          "Scaler. Software Architecture and Architectural Patterns.",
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
