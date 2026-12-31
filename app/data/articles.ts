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
    slug: "memory-cache-em-net-alternativa-ao-redis",
    title: "Memory Cache em .NET: uma alternativa ao Redis",
    description:
      "Uma visão sobre o uso de cache em memória no .NET, incluindo FrozenDictionary, controle de concorrência e gerenciamento da atualização dos dados.",
    category: "Backend",
    date: "2026-12-31",
    readingTime: "5 min",
    introduction:
      "Quando falamos sobre estratégias de cache em aplicações .NET, o Redis é uma das soluções conhecidas e utilizadas. Porém, existe outro caminho: trabalhar com cache diretamente em memória, utilizando os recursos disponíveis no próprio .NET e C#. Essa abordagem pode ser uma alternativa interessante para projetos que não podem utilizar Redis, principalmente por questões de custos ou infraestrutura.",
    sections: [
      {
        heading: "Redis ou Memory Cache?",
        paragraphs: [
          "O Redis oferece uma estrutura externa para armazenamento e consulta de dados em memória.",
          "Já uma implementação de Memory Cache permite manter os dados diretamente na memória da aplicação, sem depender de um serviço externo.",
          "Apesar das diferenças de implementação, a ideia principal continua sendo a mesma: armazenar informações para evitar consultas desnecessárias à fonte de dados original.",
        ],
      },
      {
        heading: "Utilizando FrozenDictionary",
        paragraphs: [
          "Em uma implementação de cache em memória com .NET e C#, podemos utilizar o FrozenDictionary para organizar os dados e realizar buscas por meio de suas keys.",
          "Nesse cenário, as keys são utilizadas para localizar as informações armazenadas diretamente na memória.",
          "O FrozenDictionary é uma alternativa interessante para essa estrutura de consulta, considerando que o objetivo é trabalhar com dados armazenados em memória.",
        ],
      },
      {
        heading: "Controle de concorrência com Semaphore",
        paragraphs: [
          "Outro ponto importante é o controle de concorrência.",
          "Para tratar esse cenário, podemos utilizar Semaphore, controlando o acesso às operações relacionadas ao cache.",
          "Isso merece atenção principalmente quando diferentes requisições podem tentar acessar ou atualizar os dados simultaneamente.",
        ],
      },
      {
        heading: "O gerenciamento do cache continua sendo necessário",
        paragraphs: [
          "Um ponto importante é entender que trabalhar com cache em memória não significa apenas carregar os dados uma vez e deixá-los disponíveis.",
          "A mesma lógica de gerenciamento utilizada em uma solução com Redis também precisa ser considerada.",
          "Por exemplo:",
          "- Quando o cache estiver vazio, os dados podem ser carregados a partir do banco de dados.",
          "- Quando ocorrer uma atualização na fonte original, é necessário considerar a invalidação ou limpeza dos dados armazenados no cache.",
          "- Após a atualização da origem, o cache precisa ser carregado novamente para disponibilizar as informações atualizadas.",
          "Ou seja, independentemente da tecnologia utilizada, precisamos pensar em como os dados entram no cache, como são consultados e como são atualizados quando a fonte original sofre alterações.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Redis e Memory Cache são caminhos diferentes para implementar estratégias de cache em aplicações .NET.",
          "Enquanto o Redis utiliza uma infraestrutura externa, o Memory Cache permite trabalhar diretamente com os dados na memória da aplicação.",
          "A utilização de FrozenDictionary para trabalhar com keys e Semaphore para controle de concorrência são elementos que podem fazer parte dessa implementação.",
          "Entretanto, a escolha de trabalhar com cache em memória não elimina a necessidade de pensar no gerenciamento dos dados. Carregamento, atualização, invalidação e sincronização com a fonte original continuam sendo aspectos importantes.",
          "Para projetos nos quais a utilização de Redis não é viável, principalmente por questões de custos, o Memory Cache pode ser uma alternativa a considerar.",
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
