import { HOMENAJE_LEONARDO_URL } from "./sources";
import { em, ext, term, work, type LearnContent } from "./types";

export const enContent: LearnContent = {
  sourceLabels: {
    museoArtista: "Fundación Museo Jorge Oteiza, «El artista» (The Artist), text by Txomin Badiola",
    museoBiografia: "Fundación Museo Jorge Oteiza, «Biografía» (Biography)",
    guggenheimEsfera:
      "Guggenheim Bilbao, «Ensayo de desocupación de la esfera» (Study for the Emptying of the Sphere), teacher guide",
    guggenheimCaja:
      "Guggenheim Bilbao, «Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo» (Metaphysical Box by the Conjunction of Two Trihedra. Homage to Leonardo), teacher guide",
    perezMoreno:
      "Pérez-Moreno, L. C. and López-Bahut, E. (2021), «Jorge Oteiza's de-occupation: towards an ascetic space in Spanish modern architecture (1948-60)»",
    lopezBahut:
      "López-Bahut, E. (2014), article on receptive space and the metaphysical isolator in Oteiza's city",
    accionCultural: "Acción Cultural Española, «Oteiza y la estatuaria de Arantzazu» (Oteiza and the Sculpture of Arantzazu)",
    esculturasPamplona: "Pamplona City Council, «Esculturas de Pamplona» (Oteiza records)",
  },
  hub: {
    metaTitle: "Learn: keys to understanding Oteiza",
    metaDescription:
      "Guides to understanding Jorge Oteiza's work: what he meant by the void (his Experimental Programme), the vocabulary of his sculptures and keys to looking at them calmly.",
    eyebrow: "Reading guides",
    title: "Learn: keys to understanding Oteiza",
    intro:
      "Ways into the work of Jorge Oteiza: a guide to understanding what is usually called his theory of the void, a glossary to keep the terminology from getting in the way, and a route through his sculptures in Pamplona. No rush, and nothing taken for granted that the wall labels do not explain.",
    cards: [
      {
        key: "pillar",
        index: "01",
        title: "The theory of the void of Jorge Oteiza, explained",
        description:
          "What it means to de-occupy space, how his research evolved, how an empty box differs from a metaphysical box and why he concluded his experimental sculptural work in 1959.",
        cta: "Read the guide",
      },
      {
        key: "glossary",
        index: "02",
        title: "Glossary: understanding Oteiza",
        description:
          "Fifteen terms for reading his work without getting lost in the jargon. Each entry includes a short definition, a work where you can see it and the main source.",
        cta: "Open the glossary",
      },
      {
        key: "route",
        index: "03",
        title: "Oteiza route in Pamplona",
        description:
          "Six outdoor works, put in order with keys for looking at them, from the Arrosadia campus to Plaza Félix Huarte.",
        cta: "Follow the route",
      },
    ],
    howToTitle: "How to use these pages",
    steps: [
      {
        title: "Start with the guide",
        text: "It gives you the essential context for understanding what Oteiza is looking for in the void and how his sculpture changes over time.",
      },
      {
        title: "Turn to the glossary when a term comes up",
        text: "Every technical word is defined and linked to a work. You can read the whole guide and come back to whichever term you missed.",
      },
      {
        title: "Return to the map with new questions",
        text: "After reading, try looking at a work by paying attention to the void, the planes and what happens when you move around it.",
      },
    ],
    catalogCta: "Browse the catalogue",
    mapCta: "Back to the map",
    note: "These pages are available in Spanish, English and Basque.",
  },
  pillar: {
    metaTitle: "Theory of the void of Oteiza, explained",
    metaDescription:
      "What it means to de-occupy space, how the empty box differs from the metaphysical box and why Oteiza concluded his experimental sculptural work in 1959. With works and sources.",
    breadcrumbLabel: "Theory of the void",
    eyebrow: "Learn · Theory of the void",
    title: "The theory of the void of Jorge Oteiza, explained",
    metaLine: "Reading guide · 9 minutes · Published on 27 December 2026",
    intro:
      "Jorge Oteiza (Orio, 1908 - Donostia, 2003) is one of the central sculptors of twentieth-century Spanish art. His work revolves around an idea that is hard to put into words: de-occupying space. What is usually called his theory of the void is, in his own terms, the Experimental Programme. This guide explains what it means, how his research evolved and why in 1959 he concluded his experimental sculptural work.",
    summaryTitle: "In 30 seconds",
    summary: [
      "For Oteiza, sculpture does not fill a space: it de-occupies it.",
      "The void is not a passive absence. It is a space that becomes active and that the viewer completes.",
      "His sculptural research culminates in 1958-59. He then concludes his experimental sculptural work and continues working in theory, poetry and culture.",
    ],
    tocTitle: "In this guide",
    toc: [
      { id: "quien-fue", label: "Who was Jorge Oteiza?" },
      { id: "desocupar", label: "What it means to de-occupy space" },
      { id: "etapas", label: "The stages of a research" },
      { id: "esfera-al-cubo", label: "From the sphere to the cube" },
      { id: "caja-vacia-caja-metafisica", label: "Empty box and metaphysical box" },
      { id: "proposito-experimental", label: "The Experimental Programme and the end" },
      { id: "como-mirar", label: "How to look at a work by Oteiza" },
      { id: "preguntas-frecuentes", label: "Frequently asked questions" },
      { id: "fuentes", label: "Sources and further reading" },
    ],
    who: {
      id: "quien-fue",
      heading: "Who was Jorge Oteiza?",
      paragraphs: [
        "Jorge Oteiza was born in Orio (Gipuzkoa) in 1908 and died in Donostia in 2003. He was a sculptor, poet and essayist, and one of the central figures in the renewal of Basque art in the twentieth century. He was self-taught and spent a long period in South America, where he taught ceramics and began to shape his thinking about art and society.",
        "In the early 1950s he received the commission for the sculpture of the new basilica of Arantzazu, a project that occupied him, on and off, until 1969. In 1957 he won the Grand Prize for Sculpture at the 4th São Paulo Biennial. Two years later, in 1959, he announced that his sculptural work was complete. The decision came as a surprise, since it arrived at the height of his international recognition.",
        [
          "He did not abandon art. He wrote essays such as ",
          em("Quousque Tandem!"),
          " (1963), worked on architectural and film projects, took part in Basque cultural life and, between 1972 and 1974, returned to sculptural experimentation with the ",
          term("laboratorio-de-tizas"),
          ". In 2003 the museum named after him opened in Alzuza (Navarra), designed by Francisco Javier Sáenz de Oiza.",
        ],
      ],
    },
    desocupar: {
      id: "desocupar",
      heading: "What it means to de-occupy space",
      paragraphs: [
        [
          "Sculpture has traditionally been understood as a mass that occupies a place. Oteiza reverses the premise: sculpture should remove matter and expression so that the space left behind becomes the true protagonist. He calls this process ",
          term("desocupacion-espacial"),
          ".",
        ],
        "It is not a matter of making a hole or hollowing out a block for its own sake. The void Oteiza is looking for is an active space, a place that the viewer completes with their presence. Sculpture does not say everything there is to see: it stages an absence so that the person looking has something to do.",
        "The Guggenheim Bilbao explains the process with a simple image that Oteiza himself used: a bitten apple. What remains after the bite is not just an incomplete fruit; it is the record of a mass that is no longer there and of the space that now takes its place. The gap works in much the same way in Oteiza's sculpture.",
        [
          "From there he moves to a broader idea: the ",
          term("estatua-masa-energia"),
          " gives way, through the trans-statue, to the statue-energy. The first occupies a place; the second is built from light units that release energy and bring the space around them into relation. Oteiza compares this change to fission and fusion: instead of mass breaking apart, he proposes light units that fit together.",
        ],
        [
          "The ",
          term("vacio"),
          " is therefore not just one theme among others. It is the centre of his poetics and the reason his best-known sculptures are seen as places that open up, not objects that close in on themselves.",
        ],
      ],
    },
    etapas: {
      id: "etapas",
      heading: "The stages of a research",
      intro:
        "Oteiza's career is not a succession of styles. It is an investigation that moves forward through problems, doubles back and starts again. These are the dates that help you find your bearings.",
      items: [
        {
          period: "1928-1940",
          title: "First works",
          text: "He trains as a self-taught artist and works with the human figure between Expressionism and primitivism. Embil Pilotaria (c. 1928) belongs to this period.",
        },
        {
          period: "1950",
          title: "Arantzazu",
          text: "He takes on the sculpture for the new basilica of Arantzazu. The bishopric censors the project in 1954; the definitive installation is delayed until 1969.",
        },
        {
          period: "1950s",
          title: "Experimental families",
          text: "He develops the Experimental Programme through hundreds of models and series: de-occupation of the sphere, opening of polyhedra, empty constructions, boxes.",
        },
        {
          period: "1957",
          title: "São Paulo",
          text: "Grand Prize for Sculpture at the 4th São Paulo Biennial and publication of the report Propósito Experimental 1956-1957.",
        },
        {
          period: "1958-1959",
          title: "Final works",
          text: "Empty boxes and metaphysical boxes. In 1959 he declares his experimental sculptural work complete.",
        },
        {
          period: "1972-1974",
          title: "Chalk Laboratory",
          text: "He returns to unfinished series and experiments with chalk. Late works such as Proposición dinámica and Irekidurak come out of it.",
        },
        {
          period: "1980-2000",
          title: "Public work",
          text: "His sculpture reaches public spaces in Bilbao, Donostia, Pamplona, Vitoria-Gasteiz and other cities, often as monumental enlargements of experimental pieces.",
        },
      ],
    },
    families: {
      id: "esfera-al-cubo",
      heading: "From the sphere to the cube: how he arrived at the boxes",
      intro:
        "Oteiza's research does not move in a straight line. It works through families of problems: each series poses a question and the works are experiments that correct one another. These are the main ones.",
      items: [
        {
          title: "De-occupation of the sphere",
          text: [
            "He works with curved, dynamic forms, as if the sphere were losing mass and opening up to the air. ",
            work("obra-2"),
            " (1958/2002) is the best-known public version: an oval that does not enclose a volume but lets space pass through.",
          ],
        },
        {
          title: "Opening of polyhedra",
          text: "The closed body gives way to structures that open and fold. It is an intermediate step towards lighter constructions, in which the planes begin to separate and the interior is no longer protected by a continuous mass.",
        },
        {
          title: "Empty constructions",
          text: [
            "Metal planes that frame space without closing it. ",
            work("obra-4"),
            " (1957/2002), on the Paseo Nuevo in Donostia, is the clearest example: the steel cuts through the air and the horizon of the Cantabrian Sea enters the work.",
          ],
        },
        {
          title: "Empty boxes",
          text: [
            "The cube becomes the main problem. Oteiza takes it apart into planes and leaves an ",
            term("caja-vacia"),
            ", often open on one side. ",
            work("obra-14"),
            " (1975/1992) and ",
            work("obra-11"),
            " (1959/1997) belong to this family.",
          ],
        },
        {
          title: "Metaphysical boxes",
          text: [
            "They no longer necessarily start from the cube: they are built by joining trihedra and dihedra. The interior is a dark, sacred space, especially when the box rests on a stone pedestal. ",
            work("obra-25"),
            " (1958/2003) and ",
            ext("Homage to Leonardo", HOMENAJE_LEONARDO_URL),
            " (1958) are good examples.",
          ],
        },
      ],
    },
    boxes: {
      id: "caja-vacia-caja-metafisica",
      heading: "Empty box and metaphysical box: not quite the same thing",
      paragraphs: [
        "In many texts, and in conversations about Oteiza, empty box and metaphysical box are used as if they were synonyms. Both belong to the final stretch of his research and share the idea that sculpture is the space it delimits, not the matter that occupies it. But the distinction is worth making.",
        [
          "The ",
          term("caja-vacia"),
          " explores the limits of the cube. Oteiza works with its faces, edges and openings until he leaves an empty interior. The ",
          term("caja-metafisica"),
          ", by contrast, is built by joining trihedra and dihedra, and does not have to start from a closed cube. The Guggenheim describes ",
          ext(
            "Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo",
            HOMENAJE_LEONARDO_URL
          ),
          " (1958) as one of the final works in this series.",
        ],
        "The difference is not only formal. The metaphysical box seeks a dark, sheltered interior space that Oteiza associates with the sacred. That is why the base matters: when the box rests on stone or marble, the void appears as a place apart from the world.",
      ],
      noteTitle: "To see it in the catalogue.",
      note: [
        work("obra-14"),
        " and ",
        work("obra-11"),
        " are empty boxes; ",
        work("obra-25"),
        " belongs to the metaphysical boxes. Some sources use the terms more loosely; this distinction is the one that best helps in reading the works.",
      ],
    },
    proposito: {
      id: "proposito-experimental",
      heading: "The Experimental Programme and the end of sculpture",
      beforeQuote: [
        [
          "Oteiza gives the name ",
          term("proposito-experimental"),
          " to his sculptural research of the 1950s. It is not a closed book or a theory written once and for all: it is a programme of work that takes shape as he makes the works.",
        ],
        [
          "In 1957, on the occasion of the 4th São Paulo Biennial, he publishes the report ",
          em("Propósito Experimental 1956-1957"),
          ", in which he organises his work into families of experiments. The process culminates in 1958-59 with the final works. Oteiza reaches a point where he considers that the research has gone as far as it can. In 1959 he declares his experimental sculptural work complete.",
        ],
      ],
      quote: {
        text: "«If the contemporary artist does not conclude within art, the man with a new existential sensibility is not born, the politically new man does not begin».",
        attribution:
          "Jorge Oteiza · quoted by the Fundación Museo Jorge Oteiza (translated from Spanish)",
      },
      afterQuote: [
        "Why give up something that was beginning to bring him international recognition? Oteiza's answer is not exactly that of an artist running out of steam. His idea is that art does not end in the object: it serves to form a new person, capable of acting in society. When the experimental process reaches its limit, he continues by other means.",
        [
          "In 1972-1974 he returns to experimentation with the ",
          term("laboratorio-de-tizas"),
          ". It is not a step backwards: it is a way of closing series that had been left open.",
        ],
      ],
    },
    howTo: {
      id: "como-mirar",
      heading: "How to look at a work by Oteiza",
      intro:
        "Before you read the label, look. For thirty seconds, walk around the work and notice what it does with the space around it. These four questions are a good place to start:",
      questions: [
        "What takes the place of mass? Where is the gap, and how does it relate to the air, the light or the landscape?",
        "What happens if you move? Does the relationship between the planes change, does an interior appear, does a shadow disappear?",
        "What materials are there, and how are they treated? Are they solid or light? Closed or open?",
        "What do you expect to find, and what do you find? Compare your first impression with the label and with another work by Oteiza.",
      ],
      afterList: [
        "Try ",
        work("obra-13"),
        " and ",
        work("obra-14"),
        ": the first still starts from the human figure; the second is an empty box. Between the two there is a shift that sums up much of his work.",
      ],
      asideTitle: "A common mistake",
      asideText:
        "Looking for a hidden figure. In most of his mature work there is no figure to decipher: there are spatial relationships to perceive. Sometimes the work consists precisely of what is not there.",
    },
    faq: {
      id: "preguntas-frecuentes",
      heading: "Frequently asked questions",
      items: [
        {
          question: "Why did Oteiza abandon sculpture in 1959?",
          answer:
            "Because he considered that his experimental sculptural research had reached its limit. It was not a withdrawal from art: he moved on to theory, poetry, architecture and cultural activism, and between 1972 and 1974 he experimented again with the Chalk Laboratory.",
        },
        {
          question: "What is a metaphysical box?",
          answer:
            "It is a final box built by joining trihedra and dihedra that delimits a dark interior space, conceived as a place of protection and sacred meaning. It is not a container for keeping objects: it is a way of presenting the void.",
        },
        {
          question: "What is the difference between an empty box and a metaphysical box?",
          answer:
            "Both belong to the final stretch of his work, but the empty box starts from the cube and its limits, while the metaphysical box is built by joining trihedra and dihedra. In practice, some sources use the terms loosely; this guide distinguishes the series so as to read the works more clearly.",
        },
        {
          question: "What is Oteiza's relationship with Malevich?",
          answer:
            "Oteiza studies Kazimir Malevich's Suprematist painting and draws from it his Malevich units: unstable trapezoidal surfaces that he uses as modules. It is not a stylistic influence but a working tool that appears in sculptures and reliefs from the mid-1950s.",
        },
        {
          question: "Where can his works be seen?",
          answer:
            "At Espacio Oteiza we have geolocated 53 works, including built pieces, landscape interventions and unbuilt projects. The map shows where they are and the catalogue brings their records together. Some are in public spaces and others in museums or collections.",
        },
      ],
    },
    sources: {
      id: "fuentes",
      heading: "Sources and further reading",
      intro:
        "This guide draws on the following sources. Statements about Oteiza's biography follow the chronology of the Museo Oteiza; definitions of the void, the boxes and the Experimental Programme are checked against the Guggenheim Bilbao guides and the academic literature.",
      methodTitle: "How this guide was prepared.",
      method: [
        "The text was written from the sources cited and does not reproduce paragraphs verbatim. Where sources use a term loosely, this is noted in the explanation. Published on 27 December 2026.",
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
    mapCta: "See the works on the map",
    catalogCta: "Browse the catalogue",
    relatedEyebrow: "Keep reading",
    relatedTitle: "From concept to works",
    glossaryCta: "Glossary: understanding Oteiza",
    relatedWorkIds: ["obra-2", "obra-4", "obra-25"],
    routeCta: "Oteiza route in Pamplona",
    schema: {
      learningResourceType: "Reading guide",
      educationalLevel: "General audience",
      audienceType: "General audience, students and teachers",
      teaches: [
        "spatial de-occupation",
        "empty box",
        "metaphysical box",
        "Experimental Programme",
      ],
    },
  },
  glossary: {
    metaTitle: "Glossary: understanding Oteiza",
    metaDescription:
      "Jorge Oteiza glossary: de-occupation, empty box, metaphysical box, Experimental Programme, Chalk Laboratory and other terms, with examples from his works.",
    breadcrumbLabel: "Glossary",
    eyebrow: "Learn · Glossary",
    title: "Glossary: understanding Oteiza",
    intro:
      "Fifteen terms for reading the work of Jorge Oteiza without getting lost in the jargon. Each entry includes a short definition, a related work and the main source.",
    note: "Some terms are often used as synonyms, such as empty box and metaphysical box. Here they are explained separately so that the difference helps you look more closely at the works.",
    jumpLabel: "Go to a term",
    examplesLabel: "Related works",
    sourceLabel: "Main source",
    seeAlsoLabel: "See also",
    ctaEyebrow: "Keep reading",
    ctaTitle: "From the term to the full explanation",
    ctaText:
      "The glossary is designed as a companion to the main guide. If you want to understand how all these concepts fit together, start with the theory of the void.",
    ctaPillar: "Read the full guide",
    ctaBack: "Back to Learn",
    ctaRoute: "See the Pamplona route",
    updatedNote:
      "Contents last reviewed: 27 December 2026. Definitions draw on the sources cited in each entry.",
    terms: [
      {
        id: "aislador-metafisico",
        term: "Metaphysical isolator",
        definition:
          "Recent scholarship calls metaphysical isolator a free space conceived as a pure spiritual construction, capable of bringing aesthetic and existential energy to the city. The term describes how Oteiza transfers to the urban space the idea of a receptive void that he had previously explored in sculpture and architecture.",
        keyIdea:
          "It can take the form of a square, a wall or a monument, but its function is not to decorate: it is to order a place where someone can stop and inhabit it inwardly.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-23" }],
        sources: ["lopezBahut", "accionCultural"],
        seeAlso: ["espacio-receptivo", "muro", "vacio"],
      },
      {
        id: "caja-metafisica",
        term: "Metaphysical box",
        definition:
          "The metaphysical box is each of the final boxes Oteiza builds by joining trihedra and dihedra, not necessarily from a cube. Its minimal planes delimit a dark, sheltered interior that the artist conceives as a sacred space.",
        keyIdea:
          "It belongs to the final works of 1958-59 and pushes to the limit the idea that sculpture is the void it delimits, not the matter surrounding it. A stone or marble base reinforces that sense of a place apart.",
        examples: [
          { artworkId: "obra-25" },
          { label: "Homage to Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["guggenheimCaja", "perezMoreno"],
        seeAlso: ["caja-vacia", "triedro-y-diedro", "espacio-receptivo"],
      },
      {
        id: "caja-vacia",
        term: "Empty box",
        definition:
          "The empty box is the final series in which Oteiza explores the limits of the cube. Thin metal sheets define an empty interior, often open or missing on one side, so that the cube stops being a solid volume and becomes a spatial frame.",
        keyIdea:
          "The viewer does not look at a mass but at a void that the work protects and cuts out. That opening is what allows space to enter the sculpture and the piece to become, in Oteiza's words, a receptive space.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-11" }],
        sources: ["guggenheimCaja", "museoArtista"],
        seeAlso: ["caja-metafisica", "construccion-vacia", "vacio"],
      },
      {
        id: "construccion-vacia",
        term: "Empty construction",
        definition:
          "The empty construction is the family of sculptures made of planes and light units that cut out space without closing it. Unlike the box, it does not seek to delimit an interior with six faces: it opens the form and lets the air pass through.",
        keyIdea:
          "The work does not occupy space: it frames it. In empty constructions, the landscape, the light and the viewer's movement are as much part of the sculpture as the metal.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-17" }],
        sources: ["museoArtista", "guggenheimEsfera"],
        seeAlso: ["caja-vacia", "unidad-malevich", "vacio"],
      },
      {
        id: "desocupacion-espacial",
        term: "Spatial de-occupation",
        definition:
          "Spatial de-occupation is Oteiza's central procedure: removing mass and expression from sculpture so that space, not volume, becomes the protagonist. It is not simply a matter of taking away material or making a hole, but of turning the void into an active space that the viewer completes.",
        keyIdea:
          "Oteiza develops it above all between 1950 and 1959, from the de-occupation of the sphere to the boxes. It is the tool that links his experimental series with his idea of a sculpture capable of acting on the person looking at it.",
        examples: [{ artworkId: "obra-2" }, { artworkId: "obra-4" }, { artworkId: "obra-14" }],
        sources: ["guggenheimEsfera", "museoArtista"],
        seeAlso: ["vacio", "estatua-masa-energia", "construccion-vacia", "caja-vacia"],
      },
      {
        id: "espacio-receptivo",
        term: "Receptive space",
        definition:
          "Receptive space is the void delimited by the work that welcomes the viewer and allows them to inhabit it inwardly. Oteiza connects it with protection, silence and the sacred: the void is not there to be filled, but so that someone can be in it.",
        keyIdea:
          "In sculpture it takes shape in the boxes and empty constructions; in the city, its equivalent is the metaphysical isolator. The difference between a hole and a receptive space is the relationship the work proposes with the viewer.",
        examples: [{ artworkId: "obra-14" }, { artworkId: "obra-7" }],
        sources: ["lopezBahut", "guggenheimCaja"],
        seeAlso: ["vacio", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "estatua-masa-energia",
        term: "Statue-mass, trans-statue and statue-energy",
        definition:
          "Oteiza calls statue-mass traditional sculpture understood as a block that occupies a place. That mass is dematerialised by way of the trans-statue until it reaches the statue-energy: a construction of light units that releases energy and activates the space around it.",
        keyIdea:
          "The shift from one to the other is the core of his research in the 1950s. Oteiza compares this change to fission and fusion: instead of mass breaking apart, he proposes light units that fit together.",
        examples: [{ artworkId: "obra-16" }, { artworkId: "obra-17" }],
        sources: ["museoArtista"],
        seeAlso: ["desocupacion-espacial", "vacio", "unidad-malevich"],
      },
      {
        id: "laboratorio-de-tizas",
        term: "Chalk Laboratory",
        definition:
          "The Chalk Laboratory is the experimental phase in which Oteiza, between 1972 and 1974, returned to some of the series he had left unfinished when he concluded his experimental sculptural work in 1959. In it he works with chalk and takes up again the method of models and variations.",
        keyIdea:
          "It is not a step backwards but a way of closing what had been left open. Late public works such as Proposición dinámica and Irekidurak derive from this laboratory.",
        examples: [{ artworkId: "obra-53" }, { artworkId: "obra-54" }],
        sources: ["museoBiografia", "museoArtista"],
        seeAlso: ["laboratorio-experimental", "proposito-experimental"],
      },
      {
        id: "laboratorio-experimental",
        term: "Experimental Laboratory",
        definition:
          "The Experimental Laboratory is the body of hundreds of small models with which Oteiza tests variations before arriving at a definitive work. They are made from basic materials and organised in families that share the same formal problem.",
        keyIdea:
          "It is the workshop where the series of the de-occupation of the sphere, empty constructions and boxes are born. To look at a work by Oteiza without imagining that process of successive tests is to stop at the result.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-3" }],
        sources: ["museoArtista"],
        seeAlso: ["proposito-experimental", "unidad-malevich", "laboratorio-de-tizas"],
      },
      {
        id: "mueble-metafisico",
        term: "Metaphysical furniture",
        definition:
          "In López-Bahut's reading, metaphysical furniture is a piece conceived for an architectural interior: a minimal object that orders a receptive space and places it at the service of the person who inhabits it. It is the domestic counterpart of the metaphysical isolator, which acts in the public space of the city.",
        keyIdea:
          "The empty box can be read as metaphysical furniture when it is thought within architecture. With this term, the specialised literature brings sculpture into the room and everyday life, not into the monument.",
        examples: [
          { artworkId: "obra-14" },
          { label: "Homage to Leonardo (1958), Guggenheim Bilbao", href: HOMENAJE_LEONARDO_URL },
        ],
        sources: ["lopezBahut", "museoArtista"],
        seeAlso: ["espacio-receptivo", "aislador-metafisico", "caja-vacia"],
      },
      {
        id: "muro",
        term: "Wall",
        definition:
          "The wall is the element of planes and Malevich units that separates space and, at the same time, opens it. In Oteiza it is not merely an enclosure: it is a surface that organises movement and can become a receptive space.",
        keyIdea:
          "One of its most important developments is the wall-façade of Arantzazu, where sculpture and architecture form a single piece. The wall does not block the void: it constructs it and offers it to whoever approaches.",
        examples: [{ artworkId: "obra-7" }, { artworkId: "obra-51" }],
        sources: ["accionCultural", "museoArtista"],
        seeAlso: ["aislador-metafisico", "unidad-malevich", "espacio-receptivo"],
      },
      {
        id: "proposito-experimental",
        term: "Experimental Programme",
        definition:
          "The Experimental Programme is the programme of sculptural research that Oteiza develops during the 1950s and presents in the catalogue of the 4th São Paulo Biennial (1957). In it he submits sculpture to a series of families of experiments and culminates in 1958-59 with the final works.",
        keyIdea:
          "It is not a closed manifesto but a plan of work that is corrected as it is carried out. In 1957 he publishes the report Propósito Experimental 1956-1957; two years later he considers the research complete.",
        examples: [{ artworkId: "obra-45" }, { artworkId: "obra-25" }],
        sources: ["museoArtista", "museoBiografia"],
        seeAlso: ["desocupacion-espacial", "laboratorio-experimental", "caja-vacia", "caja-metafisica"],
      },
      {
        id: "triedro-y-diedro",
        term: "Trihedron and dihedron",
        definition:
          "A dihedron is the joining of two planes; a trihedron, of three planes meeting at a vertex, like the open corner of a cube. Oteiza uses them as pieces to build boxes and walls, and combines them with Malevich units.",
        keyIdea:
          "The opposition of two dihedra, for example, gives its title to his homage to Sáenz de Oiza in Pamplona. Understanding these two basic forms helps to see that Oteiza's boxes are not closed cubes but articulations of planes.",
        examples: [{ artworkId: "obra-10" }, { artworkId: "obra-25" }],
        sources: ["guggenheimCaja"],
        seeAlso: ["caja-metafisica", "unidad-malevich", "muro"],
      },
      {
        id: "unidad-malevich",
        term: "Malevich unit",
        definition:
          "The Malevich unit is a small flat trapezoidal surface that Oteiza extracts from Malevich's irregular squares. It combines a stable right angle with a dynamic diagonal and works as a module for constructing void.",
        keyIdea:
          "It appears in sculptures and reliefs from the mid-1950s. It is not a decorative motif: it is a working piece that, combined with others, makes it possible to build planes, voids and spaces without resorting to mass.",
        examples: [{ artworkId: "obra-17" }, { artworkId: "obra-47" }],
        sources: ["guggenheimEsfera", "perezMoreno"],
        seeAlso: ["desocupacion-espacial", "construccion-vacia", "triedro-y-diedro"],
      },
      {
        id: "vacio",
        term: "Void",
        definition:
          "The void is the space that Oteiza's sculpture does not fill or decorate, but delimits and activates. It is not simple absence: it can be a receptive space, charged with energy and spiritual meaning.",
        keyIdea:
          "Understanding the void as presence, not as lack, is the key to his entire work. That is why his best-known sculptures are not seen as closed objects but as places that open up to whoever stands in front of them.",
        examples: [{ artworkId: "obra-4" }, { artworkId: "obra-14" }, { artworkId: "obra-2" }],
        sources: ["guggenheimEsfera", "guggenheimCaja"],
        seeAlso: ["desocupacion-espacial", "espacio-receptivo", "caja-metafisica"],
      },
    ],
  },
  route: {
    metaTitle: "Oteiza in Pamplona: a route through 6 works",
    metaDescription:
      "A route through six works by Jorge Oteiza in Pamplona: what to see, in what order, how to read each piece and a map to follow the walk.",
    breadcrumbLabel: "Pamplona route",
    eyebrow: "Routes · Pamplona",
    title: "Oteiza in Pamplona: a route through six works",
    metaLine: "City walk · 6 stops · Pamplona",
    intro:
      "Pamplona has one of the most complete concentrations of Jorge Oteiza's public work: six pieces installed between 1992 and 2000 that range from his figurative period to the empty boxes and homages. This route puts them in order, points out what to look at in each one and leaves time to wander.",
    facts: [
      { label: "Stops", value: "6 outdoor works" },
      { label: "Distance", value: "≈ 4.4 km as the crow flies" },
      { label: "Start", value: "Arrosadia campus (stop 1)" },
      { label: "Finish", value: "Plaza Félix Huarte (stop 6)" },
    ],
    mapCta: "Open the first stop on the map",
    stopMapCta: "View on the map",
    stopRecordCta: "Read the record",
    orderTitle: "The order of the route",
    orderIntro:
      "The walk starts on the Arrosadia campus of the Public University of Navarre and ends at Plaza Félix Huarte. If you are staying in the centre, you can start at stop 2 and leave stop 1 for the end. The straight-line distance between the six stops is about 4.4 km; walking times vary with the route and we do not publish them until they have been checked.",
    stops: [
      {
        artworkId: "obra-10",
        location: "Arrosadia campus, Public University of Navarre",
        key: "Oteiza turns a homage to the architect Francisco Javier Sáenz de Oiza into an exercise in planes that divide space without closing it. Notice how the work fits into the campus without occupying it like a traditional monument.",
      },
      {
        artworkId: "obra-13",
        location: "Plaza de la Libertad",
        key: "It still starts from the human figure, but the body is pierced by cavities. This is the best stop for seeing the shift from his expressive period to the later investigation of space.",
      },
      {
        artworkId: "obra-16",
        location: "Avenida Carlos III",
        key: "Three vertical bodies that keep a minimal anthropomorphic presence. It helps to understand the move from the statue-mass to a construction of light units.",
      },
      {
        artworkId: "obra-14",
        location: "Parque de la Ciudadela",
        key: "One of his best-known empty boxes: black steel planes that define an open, watchful interior. Walk around it and notice how the relationship between the faces changes with your point of view.",
      },
      {
        artworkId: "obra-11",
        location: "Parque de Yamaguchi, next to the Planetarium",
        key: "Two oblique sheets on a minimal base. It is a good example of how Oteiza reduces sculpture to a relationship between support, inclination and gap.",
      },
      {
        artworkId: "obra-12",
        location: "Plaza Félix Huarte",
        key: "The public version of the project Oteiza submitted to the competition for the Monument to the Unknown Political Prisoner. Two vertical elements and planes on the ground turn memory into an abstract presence.",
      },
    ],
    clustersTitle: "Two stretches, one route",
    clusters: [
      {
        title: "Centre and Ciudadela",
        text: "Stops 2, 3 and 4. This is the most compact stretch and works as a shorter route if you are short of time: three different moments of his work in the centre of Pamplona.",
        stops: "2 · 3 · 4",
      },
      {
        title: "Campus, Yamaguchi and Iturrama",
        text: "Stops 1, 5 and 6. The first is on the Arrosadia campus; the other two are west of the centre.",
        stops: "1 · 5 · 6",
      },
    ],
    tipsTitle: "Before you set off",
    tips: [
      "All the stops are outdoors, but some are on a campus, in parks or in grounds with opening hours. Check access before you go.",
      "Wear comfortable shoes and bring water. The full route covers several kilometres, though there are no great slopes.",
      "Walking times vary with the route and traffic. Check an up-to-date map on the day.",
      "If you are short of time, do only stops 2, 3 and 4: they bring together three different moments of his work in the centre.",
    ],
    beforeTitle: "To get more out of the route",
    beforeText:
      "The route is more rewarding if you have read the guide to the theory of the void first and have the glossary to hand. There is nothing to memorise: just take two or three questions with you and look without rushing.",
    beforeCta: "Read the guide to the void",
    glossaryCta: "Open the glossary",
    sourcesTitle: "Sources",
    sourceIds: ["esculturasPamplona"],
    updatedNote:
      "Route reviewed on 27 December 2026. Locations and details of the works should be confirmed before setting out; we do not publish walking times until they have been checked.",
    workCallout: "This work is part of the Oteiza route in Pamplona.",
    workCalloutCta: "See the Pamplona route",
    schema: {
      touristType: "Art and culture",
      itemListName: "Oteiza route in Pamplona",
    },
  },
  promo: {
    eyebrow: "Keep learning",
    title: "Understand the theory of the void",
    text: "We have prepared a reading guide and a glossary to explain the concepts that appear in the records: spatial de-occupation, empty box, metaphysical box, Experimental Programme and Chalk Laboratory.",
    pillarCta: "Read the guide",
    glossaryCta: "Open the glossary",
  },
};
