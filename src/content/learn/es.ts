import { HOMENAJE_LEONARDO_URL } from "./sources";
import { em, ext, term, work, type LearnContent } from "./types";

export const esContent: LearnContent = {
  sourceLabels: {
    museoArtista: "Fundación Museo Jorge Oteiza, «El artista», texto de Txomin Badiola",
    museoBiografia: "Fundación Museo Jorge Oteiza, «Biografía»",
    guggenheimEsfera:
      "Guggenheim Bilbao, «Ensayo de desocupación de la esfera» (guía educativa)",
    guggenheimCaja:
      "Guggenheim Bilbao, «Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo» (guía educativa)",
    perezMoreno:
      "Pérez-Moreno, L. C. y López-Bahut, E. (2021), «Jorge Oteiza's de-occupation: towards an ascetic space in Spanish modern architecture (1948-60)»",
    lopezBahut:
      "López-Bahut, E. (2014), artículo sobre el espacio receptivo y el aislador metafísico en la ciudad de Oteiza",
    accionCultural: "Acción Cultural Española, «Oteiza y la estatuaria de Arantzazu»",
    esculturasPamplona: "Ayuntamiento de Pamplona, «Esculturas de Pamplona» (fichas de Oteiza)",
  },
  hub: {
    metaTitle: "Aprender: claves para entender a Oteiza",
    metaDescription:
      "Guías para entender la obra de Jorge Oteiza: qué significa su idea del vacío (lo que él llamó Propósito Experimental), el vocabulario de sus esculturas y claves para mirarlas con calma.",
    eyebrow: "Guías de lectura",
    title: "Aprender: claves para entender a Oteiza",
    intro:
      "Puertas de entrada a la obra de Jorge Oteiza: una guía para entender lo que suele llamarse su teoría del vacío, un glosario para no perderse en los términos y una ruta por sus esculturas en Pamplona. Sin prisa y sin dar por sabido lo que no explican las cartelas.",
    cards: [
      {
        key: "pillar",
        index: "01",
        title: "La teoría del vacío de Jorge Oteiza, explicada",
        description:
          "Qué significa desocupar el espacio, cómo evolucionó su investigación, en qué se diferencian una caja vacía y una caja metafísica y por qué dio por conclusa su creación escultórica en 1959.",
        cta: "Leer la guía",
      },
      {
        key: "glossary",
        index: "02",
        title: "Glosario para entender a Oteiza",
        description:
          "Quince términos para leer su obra sin perderse en la jerga. Cada entrada incluye una definición breve, una obra donde verlo y la fuente principal.",
        cta: "Consultar el glosario",
      },
      {
        key: "route",
        index: "03",
        title: "Ruta de Oteiza en Pamplona",
        description:
          "Seis obras al aire libre, ordenadas y con claves para mirarlas, desde el campus de la Universidad Pública de Navarra hasta la plaza Félix Huarte.",
        cta: "Seguir la ruta",
      },
    ],
    howToTitle: "Cómo usar estas páginas",
    steps: [
      {
        title: "Empieza por la guía",
        text: "Te da el contexto imprescindible para entender qué busca Oteiza con el vacío y cómo cambia su escultura a lo largo del tiempo.",
      },
      {
        title: "Consulta el glosario cuando aparezca un término",
        text: "Cada palabra técnica está definida y enlazada a una obra. Puedes leer la guía entera y volver al término que se te haya escapado.",
      },
      {
        title: "Vuelve al mapa con otras preguntas",
        text: "Después de leer, prueba a mirar una obra fijándote en el hueco, en los planos y en lo que ocurre cuando te mueves a su alrededor.",
      },
    ],
    catalogCta: "Ver el catálogo",
    mapCta: "Volver al mapa",
    note: "Estas páginas están disponibles en español, inglés y euskera.",
  },
  pillar: {
    metaTitle: "Teoría del vacío de Jorge Oteiza, explicada",
    metaDescription:
      "Qué significa desocupar el espacio, en qué se diferencian la caja vacía y la caja metafísica y por qué Oteiza dio por conclusa su creación escultórica en 1959. Con obras y fuentes.",
    breadcrumbLabel: "Teoría del vacío",
    eyebrow: "Aprender · Teoría del vacío",
    title: "La teoría del vacío de Jorge Oteiza, explicada",
    metaLine: "Guía de lectura · 9 minutos · Publicado el 27 de diciembre de 2026",
    intro:
      "Jorge Oteiza (Orio, 1908 - Donostia, 2003) es uno de los escultores fundamentales del arte español del siglo XX. Su obra gira alrededor de una idea difícil de traducir a palabras: desocupar el espacio. Lo que habitualmente se llama su «teoría del vacío» es, en sus propios términos, el Propósito Experimental. Esta guía explica qué significa, cómo evolucionó su investigación y por qué en 1959 dio por conclusa su creación escultórica experimental.",
    summaryTitle: "En 30 segundos",
    summary: [
      "Para Oteiza, la escultura no llena un espacio: lo desocupa.",
      "El vacío no es una ausencia pasiva. Es un espacio que se vuelve activo y que el espectador completa.",
      "Su investigación escultórica culmina en 1958-59. Después da por conclusa su creación escultórica experimental y sigue trabajando en teoría, poesía y cultura.",
    ],
    tocTitle: "En esta guía",
    toc: [
      { id: "quien-fue", label: "¿Quién fue Jorge Oteiza?" },
      { id: "desocupar", label: "Qué significa desocupar el espacio" },
      { id: "etapas", label: "Las etapas de una investigación" },
      { id: "esfera-al-cubo", label: "De la esfera al cubo" },
      { id: "caja-vacia-caja-metafisica", label: "Caja vacía y caja metafísica" },
      { id: "proposito-experimental", label: "El Propósito Experimental y el final" },
      { id: "como-mirar", label: "Cómo mirar una obra de Oteiza" },
      { id: "preguntas-frecuentes", label: "Preguntas frecuentes" },
      { id: "fuentes", label: "Fuentes y lecturas" },
    ],
    who: {
      id: "quien-fue",
      heading: "¿Quién fue Jorge Oteiza?",
      paragraphs: [
        "Jorge Oteiza nació en Orio (Gipuzkoa) en 1908 y murió en Donostia en 2003. Fue escultor, poeta, ensayista y una de las figuras centrales de la renovación artística vasca del siglo XX. Se formó como autodidacta y pasó una larga temporada en Sudamérica, donde dio clases de cerámica y empezó a construir su pensamiento sobre el arte y la sociedad.",
        "A comienzos de los años cincuenta recibió el encargo de la estatuaria de la nueva basílica de Arantzazu, un proyecto que lo ocupó, con interrupciones, hasta 1969. En 1957 obtuvo el Gran Premio de Escultura en la IV Bienal de São Paulo. Dos años después, en 1959, anunció que daba por concluida su obra escultórica. La decisión sorprendió porque llegaba en el momento de mayor reconocimiento internacional.",
        [
          "No abandonó el arte. Escribió ensayos como ",
          em("Quousque Tandem!"),
          " (1963), trabajó en proyectos arquitectónicos y cinematográficos, participó en la vida cultural vasca y entre 1972 y 1974 retomó la experimentación escultórica con el ",
          term("laboratorio-de-tizas"),
          ". En 2003 se inauguró en Alzuza (Navarra) el museo que lleva su nombre, diseñado por Francisco Javier Sáenz de Oiza.",
        ],
      ],
    },
    desocupar: {
      id: "desocupar",
      heading: "Qué significa desocupar el espacio",
      paragraphs: [
        [
          "La escultura tradicional se entiende como una masa que ocupa un lugar. Oteiza invierte el planteamiento: la escultura debe retirar materia y expresión para que el espacio que queda sea el verdadero protagonista. A ese procedimiento lo llama ",
          term("desocupacion-espacial"),
          ".",
        ],
        "No se trata de hacer un agujero ni de vaciar un bloque por el gusto de vaciarlo. El vacío que busca Oteiza es un espacio activo, un lugar que el espectador completa con su presencia. La escultura no dice todo lo que hay que ver: organiza una ausencia para que quien mira tenga algo que hacer.",
        "El Guggenheim Bilbao explica este proceso con una imagen sencilla que el propio Oteiza utilizaba: una manzana mordida. Lo que queda después del mordisco no es solo una fruta incompleta; es el registro de una masa que ya no está y del espacio que ahora ocupa su lugar. En la escultura de Oteiza, el hueco funciona de manera parecida.",
        [
          "De ahí pasa a una idea más amplia: la ",
          term("estatua-masa-energia"),
          " deja paso, a través de la trans-estatua, a una estatua-energía. La primera ocupa un lugar; la segunda se construye con unidades ligeras que liberan energía y ponen en relación el espacio que las rodea. Oteiza compara este cambio con la fisión y la fusión: frente a la masa que se rompe, propone unidades ligeras que se acoplan.",
        ],
        [
          "El ",
          term("vacio"),
          " no es, por tanto, un tema entre otros. Es el centro de su poética y la razón por la que sus esculturas más conocidas se miran como lugares que se abren, no como objetos que se cierran.",
        ],
      ],
    },
    etapas: {
      id: "etapas",
      heading: "Las etapas de una investigación",
      intro:
        "La trayectoria de Oteiza no es una sucesión de estilos. Es una investigación que avanza por problemas, retrocede y vuelve a empezar. Estas son las fechas que ayudan a orientarse.",
      items: [
        {
          period: "1928-1940",
          title: "Primeras obras",
          text: "Se forma como autodidacta y trabaja la figura humana entre el expresionismo y el primitivismo. A esta etapa pertenece Embil Pilotaria (c. 1928).",
        },
        {
          period: "1950",
          title: "Arantzazu",
          text: "Asume la estatuaria de la nueva basílica de Arantzazu. El obispado censura el proyecto en 1954; la instalación definitiva se retrasa hasta 1969.",
        },
        {
          period: "Años cincuenta",
          title: "Familias experimentales",
          text: "Desarrolla el Propósito Experimental con cientos de maquetas y series: desocupación de la esfera, apertura de poliedros, construcciones vacías, cajas.",
        },
        {
          period: "1957",
          title: "São Paulo",
          text: "Gran Premio de Escultura en la IV Bienal de São Paulo y publicación del informe Propósito Experimental 1956-1957.",
        },
        {
          period: "1958-1959",
          title: "Obras conclusivas",
          text: "Cajas vacías y cajas metafísicas. En 1959 da por concluida su creación escultórica experimental.",
        },
        {
          period: "1972-1974",
          title: "Laboratorio de Tizas",
          text: "Retoma series inconclusas y experimenta con tizas. De ahí derivan obras tardías como Proposición dinámica o Irekidurak.",
        },
        {
          period: "1980-2000",
          title: "Obra pública",
          text: "Su escultura llega a espacios públicos de Bilbao, Donostia, Pamplona, Vitoria-Gasteiz y otras ciudades, muchas veces como ampliación monumental de piezas experimentales.",
        },
      ],
    },
    families: {
      id: "esfera-al-cubo",
      heading: "De la esfera al cubo: cómo llegó a las cajas",
      intro:
        "La investigación de Oteiza no avanza en línea recta. Funciona por familias de problemas: cada serie plantea una pregunta y las obras son ensayos que se corrigen unos a otros. Estas son las principales.",
      items: [
        {
          title: "Desocupación de la esfera",
          text: [
            "Trabaja con formas curvas y dinámicas, como si la esfera perdiera masa y se abriera al aire. La ",
            work("obra-2"),
            " (1958/2002) es su versión pública más conocida: un óvalo que no encierra un volumen, sino que deja pasar el espacio.",
          ],
        },
        {
          title: "Apertura de poliedros",
          text: "Del cuerpo cerrado se pasa a estructuras que se abren y se pliegan. Es un paso intermedio hacia construcciones más ligeras, en las que los planos empiezan a separarse y el interior deja de estar protegido por una masa continua.",
        },
        {
          title: "Construcciones vacías",
          text: [
            "Planos de metal que enmarcan el espacio sin cerrarlo. ",
            work("obra-4"),
            " (1957/2002), en el Paseo Nuevo de Donostia, es el ejemplo más claro: el acero recorta el aire y el horizonte del Cantábrico entra en la obra.",
          ],
        },
        {
          title: "Cajas vacías",
          text: [
            "El cubo se convierte en el problema principal. Oteiza lo desmonta en planos y deja un ",
            term("caja-vacia"),
            ", a menudo abierto por una de sus caras. ",
            work("obra-14"),
            " (1975/1992) y ",
            work("obra-11"),
            " (1959/1997) pertenecen a esta familia.",
          ],
        },
        {
          title: "Cajas metafísicas",
          text: [
            "Ya no parten necesariamente del cubo: se construyen por conjunción de triedros y diedros. El interior es un espacio oscuro y sagrado, sobre todo cuando la caja se apoya en un pedestal de piedra. ",
            work("obra-25"),
            " (1958/2003) y ",
            ext("Homenaje a Leonardo", HOMENAJE_LEONARDO_URL),
            " (1958) son buenos ejemplos.",
          ],
        },
      ],
    },
    boxes: {
      id: "caja-vacia-caja-metafisica",
      heading: "Caja vacía y caja metafísica: no son exactamente lo mismo",
      paragraphs: [
        "En muchos textos, y también en conversaciones sobre Oteiza, se usan caja vacía y caja metafísica como si fueran sinónimos. Las dos pertenecen al tramo final de su investigación y comparten la idea de que la escultura es el espacio que delimita, no la materia que lo ocupa. Pero conviene distinguirlas.",
        [
          "La ",
          term("caja-vacia"),
          " explora los límites del cubo. Oteiza trabaja con sus caras, sus aristas y sus aperturas hasta dejar un interior vacío. La ",
          term("caja-metafisica"),
          ", en cambio, se construye por conjunción de triedros y diedros, y no tiene por qué partir de un cubo cerrado. El Guggenheim describe ",
          ext(
            "Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo",
            HOMENAJE_LEONARDO_URL
          ),
          " (1958) como una de las obras conclusivas de esta serie.",
        ],
        "La diferencia no es solo formal. La caja metafísica busca un espacio interior oscuro, recogido, que Oteiza relaciona con lo sagrado. Por eso importa la base: cuando la caja se apoya en piedra o mármol, el vacío se presenta como un lugar aparte dentro del mundo.",
      ],
      noteTitle: "Para verlo en el catálogo.",
      note: [
        work("obra-14"),
        " y ",
        work("obra-11"),
        " son cajas vacías; ",
        work("obra-25"),
        " pertenece a las cajas metafísicas. Algunas fuentes usan los términos de forma más flexible; esta distinción es la que mejor ayuda a leer las obras.",
      ],
    },
    proposito: {
      id: "proposito-experimental",
      heading: "El Propósito Experimental y el final de la escultura",
      beforeQuote: [
        [
          "Oteiza llama ",
          term("proposito-experimental"),
          " a su investigación escultórica de los años cincuenta. No es un libro cerrado ni una teoría escrita de una vez para siempre: es un programa de trabajo que se formula mientras hace las obras.",
        ],
        [
          "En 1957, con motivo de la IV Bienal de São Paulo, publica el informe ",
          em("Propósito Experimental 1956-1957"),
          ", donde ordena su trabajo en familias de experimentos. El proceso culmina en 1958-59 con las obras conclusivas. Oteiza llega a un punto en el que considera que la investigación ha llegado tan lejos como podía. En 1959 da por concluida su creación escultórica experimental.",
        ],
      ],
      quote: {
        text: "«Si el artista contemporáneo no concluye dentro del arte, el hombre con una nueva sensibilidad existencial no nace, el hombre políticamente nuevo no empieza».",
        attribution: "Jorge Oteiza · citado por la Fundación Museo Jorge Oteiza",
      },
      afterQuote: [
        "¿Por qué dejar algo que empezaba a darle reconocimiento internacional? La respuesta de Oteiza no es exactamente la de un artista que se agota. Su idea es que el arte no termina en el objeto: sirve para formar una persona nueva, capaz de actuar en la sociedad. Cuando el proceso experimental toca su límite, continúa por otros medios.",
        [
          "En 1972-1974 vuelve a la experimentación con el ",
          term("laboratorio-de-tizas"),
          ". No es una vuelta atrás: es la forma de cerrar series que habían quedado abiertas.",
        ],
      ],
    },
    howTo: {
      id: "como-mirar",
      heading: "Cómo mirar una obra de Oteiza",
      intro:
        "Antes de leer la cartela, mira. Durante treinta segundos, recorre la obra y fíjate en qué hace con el espacio que la rodea. Estas cuatro preguntas ayudan a empezar:",
      questions: [
        "¿Qué ocupa el lugar de la masa? ¿Dónde está el hueco y cómo se relaciona con el aire, la luz o el paisaje?",
        "¿Qué pasa si te mueves? ¿Cambia la relación entre los planos, aparece un interior, desaparece una sombra?",
        "¿Qué materiales hay y cómo están tratados? ¿Son macizos o ligeros? ¿Están cerrados o abiertos?",
        "¿Qué esperas encontrar y qué encuentras? Compara tu primera impresión con la ficha y con otra obra de Oteiza.",
      ],
      afterList: [
        "Prueba con ",
        work("obra-13"),
        " y con ",
        work("obra-14"),
        ": la primera todavía parte de la figura humana; la segunda es una caja vacía. Entre las dos hay un desplazamiento que resume buena parte de su obra.",
      ],
      asideTitle: "Un error frecuente",
      asideText:
        "Buscar una figura escondida. En la mayor parte de su obra madura no hay una figura que descifrar: hay relaciones espaciales que percibir. A veces la obra consiste precisamente en lo que no está.",
    },
    faq: {
      id: "preguntas-frecuentes",
      heading: "Preguntas frecuentes",
      items: [
        {
          question: "¿Por qué abandonó Oteiza la escultura en 1959?",
          answer:
            "Porque consideró que su investigación escultórica experimental había llegado a su límite. No fue una retirada del arte: pasó a la teoría, la poesía, la arquitectura y el activismo cultural, y entre 1972 y 1974 volvió a experimentar con el Laboratorio de Tizas.",
        },
        {
          question: "¿Qué es una caja metafísica?",
          answer:
            "Es una caja conclusiva construida por conjunción de triedros y diedros que delimita un espacio interior oscuro, concebido como lugar de protección y de sentido sagrado. No es un recipiente para guardar objetos: es una forma de presentar el vacío.",
        },
        {
          question: "¿Qué diferencia hay entre una caja vacía y una caja metafísica?",
          answer:
            "Las dos pertenecen al tramo final de su obra, pero la caja vacía parte del cubo y de sus límites, mientras que la caja metafísica se construye por conjunción de triedros y diedros. En la práctica, algunas fuentes usan los términos de forma flexible; en esta guía se distingue la serie para leer mejor las obras.",
        },
        {
          question: "¿Qué relación tiene Oteiza con Malévich?",
          answer:
            "Oteiza estudia la pintura suprematista de Kazimir Malévich y extrae de ella sus unidades Malévich: superficies trapezoidales inestables que usa como módulos. No es una influencia de estilo, sino una herramienta de trabajo que aparece en esculturas y relieves desde mediados de los años cincuenta.",
        },
        {
          question: "¿Dónde se pueden ver sus obras?",
          answer:
            "En Espacio Oteiza hemos geolocalizado 53 obras, entre piezas construidas, intervenciones en el paisaje y proyectos no realizados. El mapa permite localizarlas y el catálogo reúne sus fichas. Algunas están en espacios públicos y otras en museos o colecciones.",
        },
      ],
    },
    sources: {
      id: "fuentes",
      heading: "Fuentes y lecturas",
      intro:
        "Esta guía se apoya en las siguientes fuentes. Las afirmaciones sobre la biografía de Oteiza siguen la cronología del Museo Oteiza; las definiciones sobre el vacío, las cajas y el Propósito Experimental se contrastan con las guías del Guggenheim Bilbao y con la bibliografía académica.",
      methodTitle: "Cómo se ha elaborado.",
      method: [
        "El texto se ha redactado a partir de las fuentes citadas y no reproduce párrafos literales de las mismas. Cuando las fuentes usan un término de forma flexible, se indica en la propia explicación. Fecha de publicación: 27 de diciembre de 2026.",
      ],
    },
    sourceIds: [
      "museoArtista",
      "museoBiografia",
      "guggenheimEsfera",
      "guggenheimCaja",
      "perezMoreno",
      "lopezBahut",
    ],
    mapCta: "Ver las obras en el mapa",
    catalogCta: "Consultar el catálogo",
    relatedEyebrow: "Seguir leyendo",
    relatedTitle: "Del concepto a las obras",
    glossaryCta: "Glosario para entender a Oteiza",
    relatedWorkIds: ["obra-2", "obra-4", "obra-25"],
    routeCta: "Ruta de Oteiza en Pamplona",
    schema: {
      learningResourceType: "Guía de lectura",
      educationalLevel: "Público general",
      audienceType: "Público general, estudiantes y docentes",
      teaches: [
        "desocupación espacial",
        "caja vacía",
        "caja metafísica",
        "Propósito Experimental",
      ],
    },
  },
  glossary: {
    metaTitle: "Glosario para entender a Oteiza",
    metaDescription:
      "Glosario de Jorge Oteiza: desocupación, caja vacía, caja metafísica, Propósito Experimental, Laboratorio de Tizas y otros términos, con ejemplos en sus obras.",
    breadcrumbLabel: "Glosario",
    eyebrow: "Aprender · Glosario",
    title: "Glosario para entender a Oteiza",
    intro:
      "Quince términos para leer la obra de Jorge Oteiza sin perderse en la jerga. Cada entrada incluye una definición breve, una obra relacionada y la fuente principal.",
    note: "Algunos términos se usan a menudo como sinónimos, como caja vacía y caja metafísica. Aquí se explican por separado para que la diferencia ayude a mirar mejor las obras.",
    jumpLabel: "Ir a un término",
    examplesLabel: "Obras relacionadas",
    sourceLabel: "Fuente principal",
    seeAlsoLabel: "Ver también",
    ctaEyebrow: "Sigue leyendo",
    ctaTitle: "Del término a la explicación completa",
    ctaText:
      "El glosario está pensado como apoyo a la guía principal. Si quieres entender cómo se relacionan todos estos conceptos, empieza por la teoría del vacío.",
    ctaPillar: "Leer la guía completa",
    ctaBack: "Volver a Aprender",
    ctaRoute: "Ver la ruta de Pamplona",
    updatedNote:
      "Última revisión de contenidos: 27 de diciembre de 2026. Las definiciones se apoyan en las fuentes citadas en cada entrada.",
    terms: [
      {
        id: "aislador-metafisico",
        term: "Aislador metafísico",
        definition:
          "La bibliografía reciente denomina aislador metafísico a un espacio libre pensado como una construcción espiritual pura, capaz de aportar energía estética y existencial a la ciudad. Con ese término se describe cómo Oteiza traslada al espacio urbano la idea de vacío receptivo que antes había trabajado en la escultura y la arquitectura.",
        keyIdea:
          "Puede adoptar la forma de una plaza, un muro o un monumento, pero su función no es decorar: es ordenar un lugar para que alguien pueda detenerse y habitarlo interiormente.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-23" }],
        sources: ["lopezBahut", "accionCultural"],
        seeAlso: ["espacio-receptivo", "muro", "vacio"],
      },
      {
        id: "caja-metafisica",
        term: "Caja metafísica",
        definition:
          "La caja metafísica es cada una de las cajas conclusivas que Oteiza construye por conjunción de triedros y diedros, no necesariamente a partir de un cubo. Sus planos mínimos delimitan un interior oscuro y recogido que el artista concibe como un espacio sagrado.",
        keyIdea:
          "Forma parte de las obras conclusivas de 1958-59 y lleva al límite la idea de que la escultura es el vacío que delimita, no la materia que lo rodea. La base de piedra o mármol refuerza esa sensación de lugar aparte.",
        examples: [
          { artworkId: "obra-25" },
          { label: "Homenaje a Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["guggenheimCaja", "perezMoreno"],
        seeAlso: ["caja-vacia", "triedro-y-diedro", "espacio-receptivo"],
      },
      {
        id: "caja-vacia",
        term: "Caja vacía",
        definition:
          "La caja vacía es la serie conclusiva en la que Oteiza explora los límites del cubo. Finas chapas de metal definen un interior vacío, a menudo abierto o ausente en una de sus caras, de modo que el cubo deja de ser un volumen macizo y se convierte en un marco espacial.",
        keyIdea:
          "El espectador no mira una masa, sino un hueco que la obra protege y recorta. Esa apertura es la que permite que el espacio entre en la escultura y que la pieza se vuelva, en palabras de Oteiza, un espacio receptivo.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-11" }],
        sources: ["guggenheimCaja", "museoArtista"],
        seeAlso: ["caja-metafisica", "construccion-vacia", "vacio"],
      },
      {
        id: "construccion-vacia",
        term: "Construcción vacía",
        definition:
          "La construcción vacía es la familia de esculturas formadas por planos y unidades ligeras que recortan el espacio sin cerrarlo. A diferencia de la caja, no busca delimitar un interior con seis caras, sino que abre la forma y deja que el aire la atraviese.",
        keyIdea:
          "La obra no ocupa el espacio: lo enmarca. En las construcciones vacías, el paisaje, la luz y el recorrido del espectador forman parte de la escultura tanto como el metal.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-17" }],
        sources: ["museoArtista", "guggenheimEsfera"],
        seeAlso: ["caja-vacia", "unidad-malevich", "vacio"],
      },
      {
        id: "desocupacion-espacial",
        term: "Desocupación espacial",
        definition:
          "La desocupación espacial es el procedimiento central de Oteiza: restar masa y expresión a la escultura para que el espacio, y no el volumen, sea el protagonista. No se trata solo de quitar materia ni de hacer un agujero, sino de convertir el hueco en un espacio activo que el espectador completa.",
        keyIdea:
          "Oteiza la desarrolla sobre todo entre 1950 y 1959, desde la desocupación de la esfera hasta las cajas. Es la herramienta que une sus series experimentales con su idea de una escultura capaz de actuar sobre quien la mira.",
        examples: [{ artworkId: "obra-2" }, { artworkId: "obra-4" }, { artworkId: "obra-14" }],
        sources: ["guggenheimEsfera", "museoArtista"],
        seeAlso: ["vacio", "estatua-masa-energia", "construccion-vacia", "caja-vacia"],
      },
      {
        id: "espacio-receptivo",
        term: "Espacio receptivo",
        definition:
          "El espacio receptivo es el vacío delimitado por la obra que acoge al espectador y le permite habitarlo interiormente. Oteiza lo relaciona con la protección, el silencio y lo sagrado: el hueco no está para ser llenado, sino para que alguien pueda estar en él.",
        keyIdea:
          "En la escultura se materializa en las cajas y en las construcciones vacías; en la ciudad, su equivalente es el aislador metafísico. La diferencia entre un agujero y un espacio receptivo es la relación que la obra propone con quien la mira.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-7" }],
        sources: ["lopezBahut", "guggenheimCaja"],
        seeAlso: ["vacio", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "estatua-masa-energia",
        term: "Estatua-masa, trans-estatua y estatua-energía",
        definition:
          "Oteiza llama estatua-masa a la escultura tradicional, entendida como un bloque que ocupa un lugar. Esa masa se desmaterializa pasando por la trans-estatua hasta llegar a la estatua-energía: una construcción de unidades ligeras que libera energía y activa el espacio a su alrededor.",
        keyIdea:
          "El paso de una a otra es el núcleo de su investigación de los años cincuenta. Oteiza compara este cambio con la fisión y la fusión: frente a la masa que se rompe, propone unidades ligeras que se acoplan.",
        examples: [{ artworkId: "obra-16" }, { artworkId: "obra-17" }],
        sources: ["museoArtista"],
        seeAlso: ["desocupacion-espacial", "vacio", "unidad-malevich"],
      },
      {
        id: "laboratorio-de-tizas",
        term: "Laboratorio de Tizas",
        definition:
          "El Laboratorio de Tizas es la etapa experimental con la que Oteiza retoma entre 1972 y 1974 algunas series que había dejado inconclusas al dar por conclusa su creación escultórica experimental en 1959. En ella trabaja con tizas y recupera el método de maquetas y variaciones.",
        keyIdea:
          "No es una vuelta atrás, sino una forma de cerrar lo que había quedado abierto. De este laboratorio derivan obras públicas tardías como Proposición dinámica o Irekidurak.",
        examples: [{ artworkId: "obra-53" }, { artworkId: "obra-54" }],
        sources: ["museoBiografia", "museoArtista"],
        seeAlso: ["laboratorio-experimental", "proposito-experimental"],
      },
      {
        id: "laboratorio-experimental",
        term: "Laboratorio Experimental",
        definition:
          "El Laboratorio Experimental es el conjunto de cientos de pequeñas maquetas con las que Oteiza ensaya variaciones antes de llegar a una obra definitiva. Están hechas con materiales básicos y organizadas en familias que comparten un mismo problema formal.",
        keyIdea:
          "Es el taller donde nacen las series de la desocupación de la esfera, las construcciones vacías y las cajas. Mirar una obra de Oteiza sin imaginar ese proceso de pruebas sucesivas es quedarse solo con el resultado.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-3" }],
        sources: ["museoArtista"],
        seeAlso: ["proposito-experimental", "unidad-malevich", "laboratorio-de-tizas"],
      },
      {
        id: "mueble-metafisico",
        term: "Mueble metafísico",
        definition:
          "En la lectura de López-Bahut, el mueble metafísico es la pieza concebida para un interior arquitectónico: un objeto mínimo que ordena un espacio receptivo y lo pone al servicio de quien lo habita. Es el equivalente doméstico del aislador metafísico, que actúa en el espacio público de la ciudad.",
        keyIdea:
          "La caja vacía puede leerse como un mueble metafísico cuando se piensa dentro de una arquitectura. Con este término, la bibliografía especializada lleva la escultura al terreno de la habitación y de la vida cotidiana, no al del monumento.",
        examples: [
          { artworkId: "obra-14" },
          { label: "Homenaje a Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["lopezBahut", "museoArtista"],
        seeAlso: ["espacio-receptivo", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "muro",
        term: "Muro",
        definition:
          "El muro es el elemento de planos y unidades Malévich que separa y, a la vez, abre el espacio. En Oteiza no es solo un cerramiento: es una superficie que organiza el tránsito y puede convertirse en un espacio receptivo.",
        keyIdea:
          "Uno de sus desarrollos más importantes es el muro-fachada de Arantzazu, donde la escultura y la arquitectura forman una sola pieza. El muro no tapa el vacío: lo construye y lo ofrece a quien se acerca.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-51" }],
        sources: ["accionCultural", "museoArtista"],
        seeAlso: ["aislador-metafisico", "unidad-malevich", "espacio-receptivo"],
      },
      {
        id: "proposito-experimental",
        term: "Propósito Experimental",
        definition:
          "El Propósito Experimental es el programa de investigación escultórica que Oteiza desarrolla durante los años cincuenta y presenta en el catálogo de la IV Bienal de São Paulo (1957). En él somete la escultura a una serie de familias de experimentos y culmina en 1958-59 con las obras conclusivas.",
        keyIdea:
          "No es un manifiesto cerrado, sino un plan de trabajo que se va corrigiendo mientras se hace. En 1957 publica el informe Propósito Experimental 1956-1957; dos años después considera que la investigación ha llegado a su fin.",
        examples: [{ artworkId: "obra-45" }, { artworkId: "obra-25" }],
        sources: ["museoArtista", "museoBiografia"],
        seeAlso: ["desocupacion-espacial", "laboratorio-experimental", "caja-vacia", "caja-metafisica"],
      },
      {
        id: "triedro-y-diedro",
        term: "Triedro y diedro",
        definition:
          "El diedro es la unión de dos planos; el triedro, de tres planos que concurren en un vértice, como la esquina abierta de un cubo. Oteiza los usa como piezas para construir cajas y muros, y los combina con las unidades Malévich.",
        keyIdea:
          "La oposición de dos diedros, por ejemplo, da título a su homenaje a Sáenz de Oiza en Pamplona. Entender estas dos formas básicas ayuda a ver que las cajas de Oteiza no son cubos cerrados, sino articulaciones de planos.",
        examples: [{ artworkId: "obra-10" }, { artworkId: "obra-25" }],
        sources: ["guggenheimCaja"],
        seeAlso: ["caja-metafisica", "unidad-malevich", "muro"],
      },
      {
        id: "unidad-malevich",
        term: "Unidad Malévich",
        definition:
          "La unidad Malévich es una pequeña superficie plana de forma trapezoidal que Oteiza extrae de los cuadrados irregulares de Malévich. Combina un ángulo recto estable con una diagonal dinámica, y funciona como módulo para construir vacío.",
        keyIdea:
          "Aparece en esculturas y relieves desde mediados de los años cincuenta. No es un motivo decorativo: es una pieza de trabajo que, combinada con otras, permite construir planos, huecos y espacios sin recurrir a la masa.",
        examples: [{ artworkId: "obra-17" }, { artworkId: "obra-47" }],
        sources: ["guggenheimEsfera", "perezMoreno"],
        seeAlso: ["desocupacion-espacial", "construccion-vacia", "triedro-y-diedro"],
      },
      {
        id: "vacio",
        term: "Vacío",
        definition:
          "El vacío es el espacio que la escultura de Oteiza no rellena ni decora, sino que delimita y activa. No es simple ausencia: puede ser un espacio receptivo, cargado de energía y de sentido espiritual.",
        keyIdea:
          "Entender el vacío como presencia, y no como falta, es la clave de toda su obra. Por eso sus esculturas más conocidas no se miran como objetos cerrados, sino como lugares que se abren a quien está delante.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-14" }, { artworkId: "obra-2" }],
        sources: ["guggenheimEsfera", "guggenheimCaja"],
        seeAlso: ["desocupacion-espacial", "espacio-receptivo", "caja-metafisica"],
      },
    ],
  },
  route: {
    metaTitle: "Oteiza en Pamplona: ruta por 6 obras",
    metaDescription:
      "Ruta por las seis obras de Jorge Oteiza en Pamplona: qué ver, en qué orden, cómo entender cada pieza y un mapa para seguir el recorrido.",
    breadcrumbLabel: "Ruta de Pamplona",
    eyebrow: "Rutas · Pamplona",
    title: "Oteiza en Pamplona: ruta por seis obras",
    metaLine: "Ruta urbana · 6 paradas · Pamplona",
    intro:
      "Pamplona reúne una de las concentraciones más completas de obra pública de Jorge Oteiza: seis piezas instaladas entre 1992 y 2000 que recorren desde su etapa figurativa hasta las cajas vacías y los homenajes. Esta ruta las ordena, señala qué mirar en cada una y deja tiempo para pasear.",
    facts: [
      { label: "Paradas", value: "6 obras al aire libre" },
      { label: "Distancia", value: "≈ 4,4 km en línea recta" },
      { label: "Inicio", value: "Campus de Arrosadia (parada 1)" },
      { label: "Final", value: "Plaza Félix Huarte (parada 6)" },
    ],
    mapCta: "Abrir la primera parada en el mapa",
    stopMapCta: "Ver en el mapa",
    stopRecordCta: "Leer la ficha",
    orderTitle: "El orden de la ruta",
    orderIntro:
      "El recorrido empieza en el campus de la Universidad Pública de Navarra y termina en la plaza Félix Huarte. Si te alojas en el centro, puedes empezar por la parada 2 y dejar la 1 para el final. La distancia en línea recta entre las seis paradas es de unos 4,4 km; los tiempos a pie varían según el recorrido y no los publicamos sin verificarlos.",
    stops: [
      {
        artworkId: "obra-10",
        location: "Campus de Arrosadia, Universidad Pública de Navarra",
        key: "Oteiza convierte un homenaje al arquitecto Francisco Javier Sáenz de Oiza en un ejercicio de planos que dividen el espacio sin cerrarlo. Fíjate en cómo la obra se integra en el campus sin ocuparlo como un monumento tradicional.",
      },
      {
        artworkId: "obra-13",
        location: "Plaza de la Libertad",
        key: "Todavía parte de la figura humana, pero el cuerpo aparece horadado por cavidades. Es la mejor parada para ver el tránsito entre su etapa expresiva y la investigación espacial posterior.",
      },
      {
        artworkId: "obra-16",
        location: "Avenida Carlos III",
        key: "Tres cuerpos verticales que conservan una presencia antropomorfa mínima. Sirve para entender el paso de la estatua-masa a una construcción de unidades ligeras.",
      },
      {
        artworkId: "obra-14",
        location: "Parque de la Ciudadela",
        key: "Una de sus cajas vacías más conocidas: planos de acero negro que definen un interior abierto y vigilante. Rodéala y busca cómo cambia la relación entre las caras según el punto de vista.",
      },
      {
        artworkId: "obra-11",
        location: "Parque de Yamaguchi, junto al Planetario",
        key: "Dos planchas oblicuas sobre una base mínima. Es un buen ejemplo de cómo Oteiza reduce la escultura a una relación entre apoyo, inclinación y hueco.",
      },
      {
        artworkId: "obra-12",
        location: "Plaza Félix Huarte",
        key: "La versión pública del proyecto que Oteiza presentó al concurso del Monumento al Prisionero Político Desconocido. Dos elementos verticales y planos en el suelo convierten la memoria en una presencia abstracta.",
      },
    ],
    clustersTitle: "Dos tramos, una ruta",
    clusters: [
      {
        title: "Centro y Ciudadela",
        text: "Paradas 2, 3 y 4. Es el tramo más compacto y funciona como ruta corta si tienes poco tiempo: tres momentos distintos de su obra en el centro de Pamplona.",
        stops: "2 · 3 · 4",
      },
      {
        title: "Campus, Yamaguchi e Iturrama",
        text: "Paradas 1, 5 y 6. La primera queda en el campus de la Universidad Pública de Navarra; las otras dos, al oeste del centro.",
        stops: "1 · 5 · 6",
      },
    ],
    tipsTitle: "Antes de salir",
    tips: [
      "Todas las paradas están al aire libre, pero algunas se encuentran en un campus, parques o recintos con horarios. Comprueba el acceso antes de ir.",
      "Lleva calzado cómodo y agua. La ruta completa suma varios kilómetros, aunque no tiene grandes desniveles.",
      "Los tiempos a pie cambian según el recorrido y el tráfico. Consulta un mapa actualizado el mismo día.",
      "Si vas con prisa, haz solo las paradas 2, 3 y 4: concentran tres momentos distintos de su obra en el centro.",
    ],
    beforeTitle: "Para entender mejor la ruta",
    beforeText:
      "La ruta se disfruta más si antes has leído la guía de la teoría del vacío y tienes a mano el glosario. No hace falta memorizar nada: basta con llevar dos o tres preguntas y mirar sin prisa.",
    beforeCta: "Leer la guía del vacío",
    glossaryCta: "Consultar el glosario",
    sourcesTitle: "Fuentes",
    sourceIds: ["esculturasPamplona"],
    updatedNote:
      "Ruta revisada el 27 de diciembre de 2026. Las ubicaciones y los datos de las obras deben confirmarse antes de hacer el recorrido; no publicamos tiempos a pie sin verificarlos.",
    workCallout: "Esta obra forma parte de la ruta de Oteiza en Pamplona.",
    workCalloutCta: "Ver la ruta de Pamplona",
    schema: {
      touristType: "Arte y cultura",
      itemListName: "Ruta de Oteiza en Pamplona",
    },
  },
  promo: {
    eyebrow: "Para seguir aprendiendo",
    title: "Entiende la teoría del vacío",
    text: "Hemos preparado una guía de lectura y un glosario para explicar los conceptos que aparecen en las fichas: desocupación espacial, caja vacía, caja metafísica, Propósito Experimental y Laboratorio de Tizas.",
    pillarCta: "Leer la guía",
    glossaryCta: "Consultar el glosario",
  },
};
