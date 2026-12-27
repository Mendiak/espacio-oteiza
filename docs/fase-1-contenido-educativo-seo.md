# Fase 1 · Contenido educativo y SEO de Espacio Oteiza

**Fecha:** 27 de diciembre de 2026  
**Estado:** brief de trabajo, previo a redacción e implementación  
**Idiomas:** español primero; inglés y euskera antes de publicar cada pieza  
**Alcance:** capa educativa inicial, mejora de 10 fichas clave, metadatos y página de proyecto

---

## 0. Resumen ejecutivo

La Fase 1 no intenta reescribir las 53 fichas ni rediseñar el mapa. Busca publicar una primera capa de contenido que explique a Oteiza, conecte las obras entre sí y dé al sitio una razón para aparecer en búsquedas que hoy no cubre: qué es la teoría del vacío, qué diferencia hay entre una caja vacía y una caja metafísica, cómo mirar una escultura o qué obras se pueden ver en Pamplona.

**Entregables**

1. Hub `/es/aprender`.
2. Pilar `/es/aprender/teoria-del-vacio`.
3. `/es/aprender/glosario`.
4. Ruta `/es/rutas/oteiza-en-pamplona`.
5. Guía `/es/aprender/como-mirar-una-escultura-de-oteiza`.
6. `/es/recursos-docentes`.
7. Diez fichas de obra con la plantilla v2.
8. Nueva página `/es/sobre` centrada en método, fuentes y autoría.
9. Metadatos corregidos en las páginas anteriores y enlazado interno entre todas las piezas.

**Fuera de alcance en esta fase**

- Las 43 fichas restantes.
- Rutas de Donostia, Gipuzkoa, Bizkaia u otros territorios.
- Páginas individuales por término del glosario.
- Comparativas del tipo Oteiza y Chillida.
- Rediseño del mapa o de la home más allá de una introducción breve y un acceso visible a las guías.

**Criterio de éxito**

- Las páginas nuevas están indexadas y reciben impresiones para consultas no de marca.
- Las guías enlazan de forma natural hacia fichas, ruta y mapa.
- Aumenta el número de páginas con contenido único y educativo, no solo el número de URLs.
- Las fichas clave responden a la vez a “qué es”, “cómo mirarla” y “dónde verla”.

---

## 1. Punto de partida

Datos comprobados en el repositorio y en las páginas publicadas:

- **53 obras** en `src/data/artworks.json`: 45 construidas, 2 intervenciones en el paisaje y 6 proyectos no realizados.
- Descripciones en español: **70 palabras de media**, mínimo 42, máximo 114.
- Descripciones en euskera: media de 49,6 palabras; **16 de 53 tienen menos de 40 palabras**.
- **31 de 53 títulos de obra** superan los 60 caracteres contando la plantilla `| Espacio Oteiza`; 23 pasan de 70 y el máximo llega a 111.
- `/sobre` contiene 166 palabras de prosa en español y 123 en euskera.
- El panel “Sobre” de la home duplica los textos de `/sobre` y enlaza a Wikipedia en español en los tres idiomas.
- En las propiedades de Search Console conectadas a este entorno no aparece `espacio-oteiza.vercel.app`. **No hay datos de impresiones, clics ni posiciones.** El mapa de keywords de este brief es una hipótesis que debe validarse con Search Console y con la SERP.

**Fortalezas que hay que conservar**

- El catálogo ya tiene masa crítica y referencias por obra.
- La prosa de las fichas es concreta y evita el tono de enciclopedia vacía.
- La base técnica acompaña: canonical, `hreflang`, sitemap, Open Graph y JSON-LD.
- El mapa y los filtros son un buen punto de entrada para quien ya busca una obra concreta.

**Problema central**

El sitio describe obras, pero todavía no enseña a entenderlas. Los términos importantes aparecen dentro de las fichas sin definición, las relaciones entre obras se establecen por ciudad o categoría, y las únicas páginas editoriales son demasiado breves para sostener una intención educativa.

---

## 2. Mapa de keywords y URLs

Las URLs nuevas se localizan por idioma. Los slugs en inglés y euskera deben confirmarse con revisión nativa antes de publicar.

| URL (ES) | Keyword principal | Intención | Título SEO propuesto | Caracteres |
|---|---|---|---|---:|
| `/es` | obras de Jorge Oteiza en el mapa | Navegacional y mapa | `Jorge Oteiza en el mapa: obras y espacios \| Espacio Oteiza` | 58 |
| `/es/obras` | obras de Jorge Oteiza | Catálogo | `Obras de Jorge Oteiza: catálogo y ubicación \| Espacio Oteiza` | 60 |
| `/es/sobre` | Espacio Oteiza | Marca y confianza | `Sobre Espacio Oteiza: método y fuentes \| Espacio Oteiza` | 55 |
| `/es/aprender` | entender la obra de Jorge Oteiza | Hub educativo | `Aprender: claves para entender a Oteiza \| Espacio Oteiza` | 56 |
| `/es/aprender/teoria-del-vacio` | teoría del vacío Jorge Oteiza | Explicación | `Teoría del vacío de Jorge Oteiza, explicada \| Espacio Oteiza` | 60 |
| `/es/aprender/glosario` | glosario Jorge Oteiza | Definiciones | `Glosario para entender a Oteiza \| Espacio Oteiza` | 48 |
| `/es/rutas/oteiza-en-pamplona` | obras de Oteiza en Pamplona | Ruta y visita | `Oteiza en Pamplona: ruta por 6 obras \| Espacio Oteiza` | 53 |
| `/es/aprender/como-mirar-una-escultura-de-oteiza` | cómo mirar una escultura de Oteiza | Guía práctica | `Cómo mirar una escultura de Oteiza \| Espacio Oteiza` | 51 |
| `/es/recursos-docentes` | Oteiza para niños, guía didáctica Oteiza | Docencia | `Recursos docentes: Oteiza en el aula \| Espacio Oteiza` | 53 |
| `/es/obras/[slug]` | nombre de la obra + ubicación | Ficha y visita | nombre corto + año + `\| Espacio Oteiza` | ≤ 60 |

**H1 propuestos**

- Home: `Jorge Oteiza en el mapa: obras y espacios`.
- `/obras`: `Obras de Jorge Oteiza`.
- `/sobre`: `Sobre Espacio Oteiza`.
- Pilar: `La teoría del vacío de Jorge Oteiza, explicada`.
- Glosario: `Glosario para entender a Oteiza`.
- Ruta: `Oteiza en Pamplona: ruta por seis obras`.
- Cómo mirar: `Cómo mirar una escultura de Oteiza en cinco pasos`.
- Recursos docentes: `Llevar a Oteiza al aula`.

**Relación entre home y catálogo**

- La home responde a “quiero ver dónde están las obras” y entra por el mapa.
- `/obras` responde a “quiero el catálogo completo”.
- `/aprender` responde a “quiero entender qué estoy viendo”.
- `/sobre` responde a “quién hace esto y por qué debería fiarme”.

**Descripciones SEO propuestas**

| Página | Meta description | Caracteres |
|---|---|---:|
| Home | Explora en un mapa las 53 obras de Jorge Oteiza y entiende su teoría del vacío con guías, glosario y rutas para mirar su escultura con otros ojos. | 146 |
| `/sobre` | Cómo se investiga, documenta y revisa Espacio Oteiza: fuentes, criterios editoriales, autoría y método para un archivo digital de la obra de Jorge Oteiza. | 154 |
| Pilar | Qué significa desocupar el espacio, en qué se diferencian la caja vacía y la caja metafísica y por qué Oteiza dejó la escultura en 1959. Con obras y fuentes. | 157 |
| Glosario | Glosario de Jorge Oteiza: desocupación, caja vacía, caja metafísica, Propósito Experimental, Laboratorio de Tizas y otros términos, con ejemplos en sus obras. | 158 |
| Ruta Pamplona | Ruta por las seis obras de Jorge Oteiza en Pamplona: qué ver, en qué orden, cómo entender cada pieza y un mapa para seguir el recorrido. | 136 |
| Cómo mirar | Guía en cinco pasos para mirar una escultura de Oteiza sin conocimientos de arte: observar, describir, preguntar, comparar y contextualizar. | 140 |
| Recursos docentes | Actividades listas para llevar a Oteiza al aula: mirar, dibujar, comparar y debatir. Guía para primaria, secundaria, bachillerato y familias. | 141 |

---

## 3. Arquitectura y enlazado interno

```text
Home /es
├── /es/obras
│   └── /es/obras/[slug]  (53 fichas)
├── /es/aprender
│   ├── /es/aprender/teoria-del-vacio
│   ├── /es/aprender/glosario
│   ├── /es/aprender/como-mirar-una-escultura-de-oteiza
│   └── /es/recursos-docentes
├── /es/rutas/oteiza-en-pamplona
└── /es/sobre
```

**Reglas de enlazado**

- La home enlaza a `/aprender`, a la ruta de Pamplona y a tres obras clave. No necesita enlazar a todas.
- El pilar enlaza al glosario en la primera aparición de cada término, entre 8 y 12 enlaces contextuales, y a 6 u 8 fichas de obra.
- Cada término del glosario enlaza a una o dos obras de ejemplo y a la sección del pilar donde se explica.
- Cada ficha v2 enlaza a 1 o 2 términos del glosario, 1 guía, la ruta si corresponde y 2 obras relacionadas por concepto.
- La ruta enlaza a sus 6 fichas, al pilar, al glosario y al mapa.
- `/sobre` enlaza al método, a las guías y a la página de autor.
- Evitar bloques repetidos de enlaces en todas las fichas. Los enlaces deben estar dentro del texto o en módulos específicos con sentido.

---

## 4. Pieza 1 · Pilar de la teoría del vacío

| Campo | Propuesta |
|---|---|
| URL | `/es/aprender/teoria-del-vacio` |
| Título SEO | `Teoría del vacío de Jorge Oteiza, explicada \| Espacio Oteiza` |
| H1 | `La teoría del vacío de Jorge Oteiza, explicada` |
| Meta description | Ver tabla del apartado 2 |
| Intención | Entender qué significa el vacío en Oteiza, con rigor y sin jerga innecesaria |
| Público | Curioso sin formación artística, estudiante de bachillerato, profesor, visitante que acaba de ver una obra |
| Extensión | 1.700 a 2.000 palabras |
| Tono | Claro, divulgativo, con afirmaciones respaldadas y ejemplos visuales |

### Objetivo de la pieza

Responder en la entradilla y desarrollar después la diferencia entre **vacío como hueco** y **vacío como espacio activo**. La página debe servir para entender las obras del catálogo, no para sustituir una biografía completa.

### Entradilla orientativa (60 a 80 palabras)

> Jorge Oteiza (Orio, 1908 - Donostia, 2003) es uno de los escultores fundamentales del arte español del siglo XX. Su obra gira alrededor de una idea difícil de traducir a palabras: desocupar el espacio. Esta guía explica qué significa, cómo evolucionó su investigación y por qué en 1959 decidió abandonar la escultura.

### Estructura

| Sección | Extensión | Qué debe resolver |
|---|---:|---|
| Entradilla | 60-80 palabras | Respuesta directa y promesa de la guía |
| “En 30 segundos” (recuadro) | 60 palabras | Tres ideas clave para quien solo quiere una orientación |
| `H2` ¿Quién fue Jorge Oteiza? | 180-220 palabras | Orio 1908, Donostia 2003, formación autodidacta, Arantzazu, São Paulo 1957, abandono de la escultura, museo de Alzuza |
| `H2` Qué significa desocupar el espacio | 280-350 palabras | Diferencia entre masa y espacio; el vacío no es un hueco cualquiera; el espectador se activa; ejemplo de la manzana mordida; de la estatua-masa a la estatua-energía |
| `H2` Las etapas de una investigación | 220-280 palabras | Primera etapa figurativa, etapa experimental de los cincuenta, Arantzazu, Bienal de São Paulo, obras conclusivas de 1958-59, abandono, Laboratorio de Tizas 1972-1974 |
| `H2` De la esfera al cubo | 280-350 palabras | Desocupación de la esfera, apertura de poliedros, construcciones vacías, cajas vacías, cajas metafísicas; cada familia con una obra del catálogo |
| `H2` Caja vacía y caja metafísica: no son exactamente lo mismo | 220-280 palabras | La caja vacía explora los límites del cubo; la caja metafísica se construye por conjunción de triedros y diedros; ejemplos con Homenaje a Leonardo, Odiseo, Momento Espiritual y Mirador mirando |
| `H2` El Propósito Experimental y el final de la escultura | 220-280 palabras | Qué fue, por qué se asocia a 1957, por qué concluye en 1959, qué hizo después Oteiza |
| `H2` Cómo mirar una obra de Oteiza | 160-200 palabras | Cuatro claves de observación y enlace a la guía completa |
| `H2` Preguntas frecuentes | 180-220 palabras | Cinco respuestas breves y visibles |
| `H2` Fuentes y lecturas | 60-100 palabras | Bibliografía comentada, no un listado de enlaces sueltos |
| Caja de autor y revisión | 40-60 palabras | Quién escribe, quién revisa, fecha de revisión solo si hubo cambio sustantivo |

### Contenido mínimo de cada bloque

**“En 30 segundos”**

- Para Oteiza, la escultura no consiste en llenar un espacio con materia, sino en desocuparlo.
- El vacío no es ausencia pasiva: es un espacio que se vuelve activo y que el espectador completa.
- Su investigación culmina en 1958-59 con las obras conclusivas; después abandona la escultura y sigue trabajando en teoría, poesía y cultura.

**Etapas**

- Primera etapa: figuración y primitivismo, con obras como *Coreano* o *Embil Pilotaria*.
- Años cincuenta: investigación abstracta, *Unidades Malévich*, familias experimentales.
- Arantzazu: encargo en 1950, paralización en 1954, instalación final en 1969.
- 1957: Gran Premio de Escultura en la IV Bienal de São Paulo e informe *Propósito Experimental 1956-1957*.
- 1958-1959: obras conclusivas, cajas vacías y cajas metafísicas.
- 1959: concluye su creación escultórica experimental.
- 1972-1974: Laboratorio de Tizas, retoma series inconclusas.
- Otras obras públicas posteriores: ampliaciones y proyectos instalados en los ochenta y dos mil.

**De la esfera al cubo**

- *Desocupación de la esfera*: formas curvas y dinámicas; ejemplo, *Variante Ovoide de la Desocupación de la Esfera*.
- *Apertura de poliedros*: paso intermedio hacia estructuras más abiertas.
- *Construcciones vacías*: planos que enmarcan el espacio sin cerrarlo; ejemplo, *Construcción Vacía*.
- *Cajas vacías*: el cubo como problema; ejemplo, *Retrato de un gudari llamado Odiseo*.
- *Cajas metafísicas*: conjunción de triedros y diedros; ejemplo, *Mirador mirando* y *Homenaje a Leonardo*.

**Caja vacía y caja metafísica**

Aquí hay que ser preciso y didáctico. Las dos series son conclusiones del mismo proceso, pero no conviene usarlas como sinónimos. La caja vacía parte del cubo y de sus límites; la caja metafísica se construye por conjunción de triedros y diedros, no necesariamente a partir de un cubo cerrado. El propio Guggenheim describe *Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo* (1958) como una obra de esta serie. La ficha de *Mirador mirando* también la vincula a la serie de cajas metafísicas. Si una fuente usa los términos de forma laxa, el artículo debe explicarlo, no ocultarlo.

**El final de la escultura**

No presentar 1959 como una retirada total del arte. Oteiza concluye una investigación escultórica concreta y pasa a la teoría, la poesía, la arquitectura y el activismo cultural. En 1972-1974 retoma la experimentación con el Laboratorio de Tizas.

### Preguntas frecuentes

- ¿Por qué abandonó Oteiza la escultura en 1959?
- ¿Qué es una caja metafísica?
- ¿Qué diferencia hay entre una caja vacía y una caja metafísica?
- ¿Qué relación tiene Oteiza con Malévich?
- ¿Dónde se pueden ver sus obras?

Las respuestas deben estar visibles en la página. No crear una página de FAQ independiente ni usar `FAQPage` como truco para conseguir rich snippets.

### Fuentes de base

- Fundación Museo Jorge Oteiza, “El artista”, texto de Txomin Badiola: https://www.museooteiza.org/jorge-oteiza
- Fundación Museo Jorge Oteiza, “Biografía”: https://www.museooteiza.org/jorge-oteiza/biografia
- Guggenheim Bilbao, guía educativa “Ensayo de desocupación de la esfera”: https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/ensayo-de-desocupacion-de-la-esfera
- Guggenheim Bilbao, guía educativa “Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo”: https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/caja-metafisica-por-conjuncion-de-dos-triedros-homenaje-a-leonardo
- Lizasoain Urcola, Joaquín (2017), *El muro de Jorge Oteiza. Un sistema para proyectar en el espacio*, tesis doctoral, UPV/EHU. No se ha localizado una URL estable; citar por título y autor.
- Pérez-Moreno, L. C. y López-Bahut, E. (2021), “Jorge Oteiza's de-occupation: towards an ascetic space in Spanish modern architecture (1948-60)”: https://zaguan.unizar.es/record/106159
- López-Bahut, Emma (2014), artículo sobre el espacio receptivo y el aislador metafísico en Oteiza: https://dialnet.unirioja.es/descarga/articulo/5599953.pdf

**Regla de uso:** las fuentes se citan en el texto cuando sostienen una afirmación concreta. No se copian párrafos literales sin comillas y atribución. Las citas de Oteiza se reservan para fragmentos verificados.

### Enlazado interno del pilar

- Glosario: vacío, desocupación, estatua-masa, espacio receptivo, Propósito Experimental, Laboratorio de Tizas, Unidad Malévich, construcción vacía, caja vacía, caja metafísica, mueble metafísico, muro.
- Fichas: Variante Ovoide, Construcción Vacía, Monumento al Padre Donostia, Odiseo, Homenaje a Malévich, Caja abierta, Mirador mirando.
- Ruta: Pamplona.
- Guía: cómo mirar una escultura.
- Recursos docentes.

### Datos estructurados y metadatos

- Tipo principal: `Article` con propiedades de `LearningResource` (`learningResourceType`, `teaches`, `educationalLevel`, `audience`) o `@type: ["Article", "LearningResource"]`.
- `about`: Jorge Oteiza.
- `inLanguage`: idioma de la página.
- `citation`: fuentes principales.
- `dateModified`: solo cuando haya habido una revisión sustantiva. No cambiar la fecha por un rebuild.
- Título y H1 no necesitan repetir “Jorge Oteiza” más de lo natural.

---

## 5. Pieza 2 · Glosario

| Campo | Propuesta |
|---|---|
| URL | `/es/aprender/glosario` |
| Título SEO | `Glosario para entender a Oteiza \| Espacio Oteiza` |
| H1 | `Glosario para entender a Oteiza` |
| Meta description | Ver tabla del apartado 2 |
| Formato | Una sola página con anclas por término. No crear una URL por término en la Fase 1 |
| Extensión | 1.400 a 1.800 palabras en total |

Cada entrada debe tener:

- Término y definición de 40 a 70 palabras.
- Una frase que explique por qué importa o qué problema resuelve.
- Una o dos obras del catálogo como ejemplo, enlazadas.
- Una fuente principal.
- Enlaces “Ver también” a otros términos.

### Términos propuestos

| Término | Definición breve | Ejemplo en el catálogo | Fuente principal |
|---|---|---|---|
| Vacío | Espacio que la escultura no rellena ni decora, sino que delimita y activa. En Oteiza no es simple ausencia: puede ser un espacio receptivo, cargado de energía y de sentido espiritual. | *Construcción Vacía*; *Retrato de un gudari llamado Odiseo* | Guggenheim, “Ensayo de desocupación de la esfera” |
| Desocupación espacial | Procedimiento por el que Oteiza resta masa y expresión a la escultura para que el espacio sea el protagonista. No es solo vaciar materia: es convertir el hueco en un espacio activo que el espectador completa. | *Variante Ovoide*; *Homenaje a Malévich* | Museo Oteiza, “El artista”; Guggenheim |
| Estatua-masa / estatua-energía | Paso de una escultura entendida como bloque de materia a una construcción de unidades ligeras que liberan energía y activan el espacio. Oteiza compara este cambio con la fisión y la fusión. | *Unidad Triple y Liviana*; *Homenaje a Malévich* | Museo Oteiza, “El artista” |
| Espacio receptivo | Vacío delimitado por la obra que acoge al espectador y le permite habitarlo interiormente. Oteiza lo relaciona con la protección, el silencio y lo sagrado. | *Caja abierta*; fachada de Arantzazu | Guggenheim; López-Bahut (2014) |
| Aislador metafísico | Espacio libre concebido como construcción espiritual pura, capaz de dar energía estética y existencial a la ciudad. Oteiza lo aplica a plazas, muros y monumentos. | *Monumento al Foguerer*; fachada de Arantzazu | López-Bahut (2014); Acción Cultural Española |
| Propósito Experimental | Investigación escultórica de los años cincuenta, presentada en el catálogo de la IV Bienal de São Paulo (1957), en la que Oteiza organiza su trabajo en familias de experimentos y que culmina en 1958-59. | *Caja abierta*; *Mirador mirando* | Museo Oteiza, “El artista” y “Biografía” |
| Laboratorio Experimental | Conjunto de cientos de pequeñas maquetas, hechas con materiales básicos, con las que Oteiza ensaya variaciones antes de llegar a obras definitivas. | *Construcción Vacía*; *Monumento al Padre Donostia* | Museo Oteiza, “El artista” |
| Laboratorio de Tizas | Etapa experimental entre 1972 y 1974 en la que Oteiza retoma series inconclusas y trabaja con tizas. De ella derivan obras públicas tardías. | *Proposición dinámica*; *Irekidurak* | Museo Oteiza, “Biografía”; fichas del catálogo |
| Unidad Malévich | Pequeña superficie plana de forma trapezoidal, extraída por Oteiza de los cuadrados irregulares de Malévich. Combina un ángulo recto estable con una diagonal dinámica y funciona como módulo para construir vacío. | *Homenaje a Malévich*; *Construcción Vacía* | Guggenheim; Pérez-Moreno y López-Bahut (2021) |
| Triedro y diedro | El diedro es la unión de dos planos; el triedro, de tres planos que concurren en un vértice, como la esquina abierta de un cubo. Oteiza los usa como piezas para construir cajas y muros. | *Homenaje a Sáenz de Oiza*; *Mirador mirando* | Guggenheim; Lizasoain Urcola (2017) |
| Construcción vacía | Familia de esculturas de planos y unidades ligeras que recortan el espacio sin cerrarlo. La obra no ocupa un volumen: lo enmarca y deja que el aire forme parte de ella. | *Construcción Vacía*; *Homenaje a Malévich* | Museo Oteiza; Guggenheim |
| Caja vacía | Serie conclusiva que explora el cubo y sus límites. Los planos definen un interior vacío, a menudo abierto o ausente en una de sus caras. | *Retrato de un gudari llamado Odiseo*; *Momento Espiritual* | Guggenheim, “Caja metafísica… Homenaje a Leonardo” |
| Caja metafísica | Serie de cajas construidas por conjunción de triedros y diedros, no necesariamente cúbicas. El interior se concibe como un espacio oscuro y sagrado, a veces sobre un pedestal de piedra. | *Mirador mirando*; *Homenaje a Leonardo* (Guggenheim) | Guggenheim; Pérez-Moreno y López-Bahut (2021) |
| Mueble metafísico | Pieza concebida para un interior arquitectónico: un objeto mínimo que ordena un espacio receptivo. Es el equivalente doméstico del aislador metafísico urbano. | *Caja vacía*; *Homenaje a Leonardo* | López-Bahut (2014); Museo Oteiza |
| Muro | Elemento de planos y unidades Malévich que separa y, a la vez, abre el espacio. En Arantzazu, el muro-fachada organiza el acceso y actúa como espacio receptivo. | *Friso de los Apóstoles y La Piedad de Arantzazu*; *Relieve para el Instituto de Inseminación Artificial* | Lizasoain Urcola (2017); Acción Cultural Española |

### Criterios de redacción

- Primera frase: definición directa, sin rodeos.
- Segunda frase: por qué importa o qué problema resuelve.
- Ejemplo concreto con enlace a la ficha.
- No usar una cita de Oteiza si no está verificada y atribuida.
- No convertir cada término en una página distinta hasta que tenga al menos 250 palabras propias y un ejemplo desarrollado. En la Fase 1, anclas dentro de una misma página.

### Datos estructurados

- `DefinedTermSet` con `hasDefinedTerm` para cada entrada.
- `DefinedTerm` con `name`, `description`, `inDefinedTermSet` y `url` con el ancla.
- El glosario también debe estar enlazado desde la introducción del pilar, no solo desde el menú.

---

## 6. Pieza 3 · Ruta de Pamplona

| Campo | Propuesta |
|---|---|
| URL | `/es/rutas/oteiza-en-pamplona` |
| Título SEO | `Oteiza en Pamplona: ruta por 6 obras \| Espacio Oteiza` |
| H1 | `Oteiza en Pamplona: ruta por seis obras` |
| Meta description | Ver tabla del apartado 2 |
| Intención | Ver obras de Oteiza en Pamplona, organizar una visita, entender cada pieza |
| Extensión | 1.000 a 1.300 palabras |
| Apoyo visual | Mapa con seis marcadores numerados y enlaces a cada ficha |

### Las seis obras

| Orden | Obra | Año | Ubicación | Coordenadas | Papel en la ruta |
|---:|---|---|---|---|---|
| 1 | Homenaje a Sáenz de Oiza. Partición del Espacio por Oposición de Dos Diedros | 1996 | Campus de Arrosadia, Universidad Pública de Navarra | 42.8018, -1.6379 | Abre la ruta con la relación entre escultura y arquitectura |
| 2 | Coreano | 1950/1999 | Plaza de la Libertad | 42.8121, -1.6424 | Muestra la etapa figurativa que ya empieza a horadarse |
| 3 | Unidad Triple y Liviana | 1950/1998 | Avenida Carlos III | 42.8179, -1.6438 | Pieza puente entre figuración y abstracción |
| 4 | Retrato de un gudari llamado Odiseo | 1975/1992 | Parque de la Ciudadela | 42.8125, -1.6489 | Caja vacía emblemática |
| 5 | Momento Espiritual. Homenaje al Estilema Vacío del Cubismo | 1959/1997 | Parque de Yamaguchi, junto al Planetario | 42.8107, -1.6641 | Caja vacía y homenaje al cubismo |
| 6 | Monumento al Prisionero Político Desconocido. Homenaje al Espíritu | 1952/2000 | Plaza Félix Huarte | 42.8064, -1.6666 | Memoria y abstracción; cierre de la ruta |

La distancia en línea recta entre las seis paradas es de aproximadamente 4,4 km en este orden. **No publicar tiempos a pie ni distancias reales sin calcularlas con un router y verificarlas sobre el terreno.** La ruta puede dividirse en dos bloques:

- **Centro histórico y Ciudadela:** paradas 2, 3 y 4.
- **Campus, Yamaguchi e Iturrama:** paradas 1, 5 y 6.

### Estructura de la página

1. **Entradilla (80-100 palabras):** cuántas obras hay, qué recorrido propone y a quién sirve. Dejar claro que son obras al aire libre en espacios públicos.
2. **Mapa de la ruta:** seis marcadores numerados, enlace a OpenStreetMap y a la home con el filtro correspondiente.
3. **Cómo usar la ruta:** orden recomendado, opción de empezar por el centro, aviso de que los tiempos están pendientes de verificación.
4. **Parada 1 a parada 6:** 80-110 palabras por parada. Cada una con:
   - Qué es y cuándo se instaló.
   - Una clave para mirarla.
   - Enlace a la ficha completa.
   - Dirección o referencia clara.
5. **Antes de venir:** enlaces al pilar y al glosario; recomendación de llevar la guía de “cómo mirar”.
6. **Fuentes y fecha de revisión.**

### Datos que hay que verificar antes de publicar

- Horarios, accesos, baños y accesibilidad de cada espacio. No todos los edificios o parques comparten condiciones.
- Tiempos a pie y trayecto entre paradas.
- Transporte público recomendado.
- Estado actual de cada obra y posibles traslados. Por ejemplo, *Unidad Triple y Liviana* ya fue trasladada en el pasado.
- Enlaces a las fichas municipales de `esculturas.pamplona.es`.

**No inventar datos prácticos.** Si un dato no se puede verificar, se omite o se indica que debe confirmarse.

### Datos estructurados

- `BreadcrumbList`.
- `ItemList` con las seis obras enlazadas.
- `TouristTrip` solo si se incluye información estable suficiente. No añadir horarios ni precios si no existen.
- `Article` como tipo principal del contenido editorial.

---

## 7. Pieza 4 · Cómo mirar una escultura de Oteiza

| Campo | Propuesta |
|---|---|
| URL | `/es/aprender/como-mirar-una-escultura-de-oteiza` |
| Título SEO | `Cómo mirar una escultura de Oteiza \| Espacio Oteiza` |
| H1 | `Cómo mirar una escultura de Oteiza en cinco pasos` |
| Meta description | Ver tabla del apartado 2 |
| Intención | Aprender a mirar sin conocimientos previos de arte |
| Extensión | 1.000 a 1.200 palabras |

### Los cinco pasos

| Paso | Qué se hace | Ejemplo con obras del catálogo |
|---|---|---|
| 1. Mira antes de leer | 30 segundos de silencio; rodea la obra si es posible | Cualquiera de las seis obras de Pamplona |
| 2. Describe sin interpretar | Material, formas, apoyos, huecos, escala, relación con el lugar | *Construcción Vacía*: planos de acero, horizonte, mar |
| 3. Busca el espacio | ¿Qué ocupa el lugar de la masa? ¿Dónde está el centro? ¿Qué cambia al moverte? | *Retrato de un gudari llamado Odiseo*: interior abierto y vigilante |
| 4. Compara | Contrasta una obra figurativa con una construcción vacía | *Coreano* frente a *Odiseo* o *Construcción Vacía* |
| 5. Contextualiza | Lee la ficha, contrasta tu lectura y vuelve a mirar | *Variante Ovoide*: de la investigación de 1958 a la pieza de 2002 |

Cada paso debe incluir:

- Una instrucción breve.
- Una pregunta para hacerse.
- Un error frecuente que conviene evitar, por ejemplo buscar una figura oculta donde la obra trabaja con relaciones espaciales.
- Un ejemplo del catálogo.

### Cierre

- “Prueba con tres obras”: enlaces a *Coreano*, *Construcción Vacía* y *Mirador mirando*.
- Enlace al pilar del vacío y a la ruta de Pamplona.
- Caja de autor y revisión.

### Datos estructurados

- `Article` con `learningResourceType: "Guía práctica"`.
- `HowTo` opcional, solo si los cinco pasos se marcan como la estructura principal de la página. No esperar rich snippets.
- `about`: Jorge Oteiza.

---

## 8. Pieza 5 · Recursos docentes

| Campo | Propuesta |
|---|---|
| URL | `/es/recursos-docentes` |
| Título SEO | `Recursos docentes: Oteiza en el aula \| Espacio Oteiza` |
| H1 | `Llevar a Oteiza al aula` |
| Meta description | Ver tabla del apartado 2 |
| Intención | Encontrar una actividad lista para usar en clase o en familia |
| Público | Docentes de primaria, secundaria y bachillerato; familias |
| Formato | Página HTML con estilos de impresión. PDF más adelante, si se puede generar sin registro |

### Contenido

1. **Cómo usar estos recursos:** 3 recomendaciones para el docente.
2. **Antes de empezar:** qué es Oteiza y qué es el vacío, en 100 palabras, con enlace al pilar y al glosario.
3. **Tres actividades:**

| Nivel | Actividad | Objetivo | Duración | Materiales |
|---|---|---|---:|---|
| Primaria (8-12) | “El espacio que falta” | Observar que quitar materia también crea forma; dibujar el hueco de un objeto cotidiano | 30-40 min | Papel, lápiz, un objeto sencillo |
| Secundaria y bachillerato (12-18) | “Una caja, tres miradas” | Comparar *Caja abierta* y *Construcción Vacía*; distinguir volumen, hueco y espacio activo | 50 min | Ficha impresa, lápiz, acceso a las imágenes |
| Familias y adultos | “Tres obras, un cuaderno” | Mirar despacio y registrar lo que cambia al moverse alrededor de la obra | 60-90 min | Cuaderno, lápiz, ruta de Pamplona o visor del mapa |

Cada actividad debe incluir:

- Objetivo formulado en una frase.
- Pasos numerados.
- Preguntas de cierre.
- Qué observar para valorar la actividad, sin convertirlo en un examen.
- Variante sin salida al aula, usando el mapa y las fichas.

4. **Recomendaciones antes de una visita:** enlaces a la ruta de Pamplona y a la guía de cómo mirar.
5. **Fuentes y créditos.** Si se adaptan ideas de guías educativas del Guggenheim o del Museo Oteiza, decirlo con claridad.

No afirmar que la actividad cumple un currículo oficial concreto sin comprobarlo antes. Se puede hablar de objetivos de aprendizaje y competencias observables.

### Datos estructurados

- `LearningResource` con `learningResourceType: "Actividad didáctica"`, `educationalLevel`, `audience`, `teaches`, `inLanguage`, `isAccessibleForFree: true` y `about`.

---

## 9. Pieza 6 · Diez fichas clave con plantilla v2

### Selección

| # | Obra | Ciudad | Año | Motivo para entrar en la primera tanda |
|---:|---|---|---|---|
| 1 | Variante Ovoide de la Desocupación de la Esfera | Bilbao | 1958/2002 | Icono pública; conecta esfera, vacío y escala urbana |
| 2 | Construcción Vacía | Donostia | 1957/2002 | La mejor puerta de entrada al concepto de construcción vacía |
| 3 | Monumento al Padre Donostia | Agiña | 1959 | Obra conclusiva y diálogo con el paisaje |
| 4 | Friso de los Apóstoles y La Piedad de Arantzazu | Oñati | 1950-1969 | El proyecto público más importante; merece guía propia más adelante |
| 5 | Retrato de un gudari llamado Odiseo | Pamplona | 1975/1992 | Caja vacía emblemática; ancla de la ruta de Pamplona |
| 6 | Homenaje a Malévich | Terrassa | 1957/1999 | Explica la relación con Malévich y las unidades Malévich |
| 7 | Caja abierta | Calella de Palafrugell | 1958/1984-1985 | Muy útil para explicar la caja vacía; su fuente actual es débil y hay que mejorarla |
| 8 | Maternidad (Amatasuna) | Itziar (Deba) | 2001 | Obra tardía, homenaje personal, paisaje y escala |
| 9 | La Ola | Barcelona | 1957/1998 | Gran visibilidad urbana en el MACBA; revisar fechas y datos antes de publicar |
| 10 | Mirador mirando | Vitoria-Gasteiz | 1958/2003 | Caja metafísica frente a las cajas vacías; excelente ejemplo didáctico |

Antes de redactar cada ficha hay que revisar fechas, materiales, ubicación y fuente. El JSON actual mezcla fechas de concepción e instalación y contiene materiales sin traducir (`aluminum`, `concrete`). La ficha v2 no debe heredar esos problemas.

### Campos de la ficha v2

Mantener los campos actuales para no romper las 53 fichas. Añadir campos opcionales que la plantilla muestre solo cuando existan:

| Campo | Uso |
|---|---|
| `summary_{lang}` | Entradilla de 40 a 60 palabras; sustituye el recorte automático de la descripción en metadatos |
| `context_{lang}` | Bloque “Por qué importa” de 80 a 120 palabras |
| `look_{lang}` | Array de 3 claves de observación |
| `concepts` | IDs del glosario; controla los enlaces y las obras relacionadas |
| `visiting_{lang}` | Información práctica verificada: acceso, dirección, notas de visita |
| `sources` | Array de `{ label, url, type }`; la primera sustituye a `reference` |
| `relatedIds` | Obras relacionadas por concepto, no por ciudad |
| `reviewedAt` | Fecha de revisión sustantiva, no de redeploy |

### Plantilla visual

1. H1 con el título completo.
2. Línea de año, ciudad y país.
3. Entradilla.
4. “Claves para mirarla”: tres viñetas.
5. “Por qué importa”: contexto.
6. Chips de conceptos, enlazados al glosario.
7. “Dónde verla”: dirección, coordenadas, acceso, enlace a OpenStreetMap.
8. “Fechas”: concepción e instalación por separado.
9. “Fuentes”: dos o tres como mínimo.
10. “Seguir aprendiendo”: una guía, una ruta si existe y dos obras relacionadas por concepto.

### Regla de títulos para Google

La plantilla actual añade `| Espacio Oteiza` a todos los títulos. En obras con nombres largos hay que usar `title.absolute` y un título corto, manteniendo el nombre completo en el H1.

Ejemplos:

| Obra | Título SEO propuesto | Caracteres |
|---|---|---:|
| Homenaje a Sáenz de Oiza… | `Homenaje a Sáenz de Oiza (Oteiza, 1996) \| Espacio Oteiza` | 56 |
| Variante Ovoide de la Desocupación de la Esfera | `Variante Ovoide de Oteiza (Bilbao) \| Espacio Oteiza` | 51 |
| Monumento al Prisionero Político Desconocido. Homenaje al Espíritu | `Homenaje al Espíritu (Oteiza, 2000) \| Espacio Oteiza` | 52 |

Regla práctica: si el título completo con año, ciudad y plantilla supera los 60 caracteres, usar nombre corto, año y “Oteiza”. El nombre oficial completo no se toca en el H1.

### Ejemplo desarrollado: Variante Ovoide de la Desocupación de la Esfera

**Título SEO:** `Variante Ovoide de Oteiza (Bilbao) | Espacio Oteiza`  
**Meta description:** La Variante Ovoide de Oteiza en Bilbao: qué significa, cómo mirarla y dónde verla frente al Ayuntamiento. Datos, contexto y claves de observación.  
**H1:** Variante Ovoide de la Desocupación de la Esfera

**Entradilla**

> La Variante Ovoide de la Desocupación de la Esfera es una escultura de acero cortén de Jorge Oteiza instalada en 2002 frente al Ayuntamiento de Bilbao. Con nueve metros de altura, amplía una pieza de 1958 y convierte el vacío en el centro de la obra.

**Por qué importa**

> La obra parte de la investigación de Oteiza sobre la desocupación de la esfera y la lleva a escala monumental en el Paseo del Campo Volantín. Frente al Ayuntamiento y junto a la ría, el óvalo abierto no se impone como un bloque: deja que el aire lo atraviese y se convierte en un umbral entre la ciudad y el agua. Es una de las formas más claras de ver cómo una idea experimental de los años cincuenta se transforma en escultura pública décadas después.

**Claves para mirarla**

- Rodéala y busca el punto en que el óvalo deja de leerse como un volumen cerrado.
- Fíjate en cómo el acero recorta el aire y deja que la ría forme parte de la pieza.
- Colócate entre la escultura y el Ayuntamiento: la obra funciona como un umbral entre el edificio y el agua.

**Conceptos:** Vacío · Desocupación espacial · Desocupación de la esfera

**Dónde verla**

- Paseo del Campo Volantín, frente al Ayuntamiento de Bilbao.
- Al aire libre, acceso libre.
- Coordenadas: 43.2636, -2.9237.
- Enlace a OpenStreetMap y al mapa de Espacio Oteiza.

**Fechas**

- 1958: pieza original de la serie de desocupación de la esfera, conservada en el MACBA.
- 25 de mayo de 2002: inauguración de la ampliación monumental en Bilbao.
- 2002: acero cortén; 9 m de altura y 6 m de diámetro.

**Fuentes**

1. Escultura Urbana, “Variante ovoide de la desocupación de la esfera” (2021).
2. Bilbao Turismo, ficha de la obra.
3. Guggenheim Bilbao, “Ensayo de desocupación de la esfera” (guía educativa).
4. Fundación Museo Jorge Oteiza, “El artista”.

**Seguir aprendiendo**

- Guía: La teoría del vacío de Jorge Oteiza, explicada.
- Glosario: Vacío, Desocupación espacial.
- Obras relacionadas: Construcción Vacía; Homenaje a Malévich; Mirador mirando.

**Revisión de datos antes de publicar:** confirmar la dirección exacta, la fecha de inauguración y las dimensiones con una segunda fuente. La ficha de Escultura Urbana ofrece 9 m de altura, 6 m de diámetro y el 25 de mayo de 2002; Bilbao Turismo debe contrastarse.

### Ajustes de JSON-LD para las fichas

- No usar `locationCreated` con la ubicación actual. Para la ubicación actual de la obra, usar `contentLocation`; reservar `locationCreated` para el lugar de creación cuando se conozca.
- `artMedium` debe tomar el texto localizado de `materials_{lang}`, no el tag interno en inglés.
- `dateCreated` debe reflejar la fecha de concepción o creación original, no mezclar concepción e instalación.
- Añadir `isPartOf` y `mainEntityOfPage` si se quiere reforzar la relación con el catálogo.
- Las obras relacionadas por concepto no necesitan un tipo nuevo, pero sí un enlazado interno coherente.

---

## 10. Página `/sobre` y autoría

La página `/sobre` no debe intentar posicionar por “Jorge Oteiza” a golpe de keyword. Su función es dar confianza y explicar cómo se construye el archivo.

**Título SEO:** `Sobre Espacio Oteiza: método y fuentes | Espacio Oteiza`  
**H1:** `Sobre Espacio Oteiza`  
**Meta description:** Ver tabla del apartado 2.

**Secciones**

1. **Qué es Espacio Oteiza:** 60-80 palabras.
2. **Qué incluye el catálogo:** 53 obras, tres categorías, tres idiomas; qué queda fuera y por qué.
3. **Cómo se investiga y revisa:** fuentes prioritarias (Museo Oteiza, Guggenheim, catálogos, prensa local, publicaciones académicas), contraste mínimo de dos fuentes en datos sensibles.
4. **Criterios editoriales:** separar concepción e instalación; no usar sinónimos con términos técnicos; señalar dudas; corregir cuando una fuente fiable lo indique.
5. **Autoría:** nombre, papel, contacto. No inventar credenciales; explicar el interés y el método.
6. **Cómo citar y reutilizar:** licencia del código y de los contenidos; aclarar que las imágenes pertenecen a sus titulares.
7. **Fecha de última revisión sustantiva.**

**Arreglo inmediato:** eliminar la duplicación entre `/sobre` y `AboutPanel`. Si se mantiene el panel en la home, debe leer los mismos textos localizados y usar el enlace a Wikipedia del idioma correspondiente.

---

## 11. Calendario y esfuerzo orientativo

| Semana | Trabajo | Entregable |
|---|---|---|
| 1 | Fuentes y mapa de keywords; esquema del pilar; definiciones del glosario; verificación de datos de las 10 obras | Fichas de investigación y glosario en borrador |
| 2 | Redacción del pilar, glosario, guía de cómo mirar y recursos docentes; primera revisión editorial | Cuatro piezas en español listas para revisión |
| 3 | Ruta de Pamplona con verificación práctica; redacción de las 10 fichas v2; metadatos y `/sobre` | Contenidos en español completos |
| 4 | Traducción y revisión nativa EN/EU; implementación, QA, datos estructurados, sitemap y medición | Fase 1 publicada |

**Esfuerzo orientativo:** 25 a 30 jornadas de persona, sin contar la verificación sobre el terreno de la ruta ni el tiempo de desarrollo. La cifra más alta está en las 10 fichas v2 y en la revisión nativa de los tres idiomas.

---

## 12. Definición de “terminado”

- Cada dato sensible está contrastado con dos fuentes fiables.
- No hay párrafos copiados sin atribución.
- Cada página tiene una intención propia, un título de 60 caracteres o menos, una meta description de 140 a 158 caracteres y un solo H1.
- Cada página aporta algo original: una comparación, una clave de observación, un ejercicio, un orden de visita o una explicación que no está en las fuentes.
- Cada página tiene entre 3 y 5 enlaces internos contextuales como mínimo.
- Los términos técnicos están definidos o enlazados en su primera aparición.
- Las fechas de revisión solo cambian cuando hay una revisión sustantiva.
- Las versiones EN y EU están revisadas por una persona nativa y tienen la misma profundidad que la española.
- El JSON-LD valida con Schema Markup Validator y Rich Results Test.
- La página funciona en móvil y, en recursos docentes, se imprime correctamente en A4.
- El sitemap incluye las URLs nuevas con `lastmod` real; `hreflang` y canonical se corresponden.

---

## 13. Riesgos y decisiones

| Riesgo | Decisión |
|---|---|
| Crear muchas páginas finas | No hacer una página por término ni una ruta por ciudad hasta que cada una tenga contenido único suficiente |
| Copiar textos de museos o Wikipedia | Parafrasear, citar y aportar valor propio; Wikipedia nunca es la única fuente |
| Inventar datos de visita | Verificar o omitir; no publicar horarios, tiempos o accesibilidad sin comprobación |
| Traducciones literales | Revisión nativa obligatoria; no publicar EN/EU sin ella |
| Fechas y materiales incoherentes en el JSON | Revisar las 10 obras clave antes de redactar; no propagar errores |
| Volumen de trabajo | Limitar la Fase 1 a 10 fichas v2; el resto se actualiza en fases posteriores |
| Canibalización entre home y `/obras` | Home para mapa y marca; `/obras` para catálogo; `/aprender` para explicaciones |

---

## 14. Fuentes consultadas para este brief

- Fundación Museo Jorge Oteiza, “El artista”: https://www.museooteiza.org/jorge-oteiza
- Fundación Museo Jorge Oteiza, “Biografía”: https://www.museooteiza.org/jorge-oteiza/biografia
- Guggenheim Bilbao, “Ensayo de desocupación de la esfera”: https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/ensayo-de-desocupacion-de-la-esfera
- Guggenheim Bilbao, “Caja metafísica por conjunción de dos triedros. Homenaje a Leonardo”: https://www.guggenheim-bilbao.eus/aprende/mundo-escolar/guias-para-educadores/caja-metafisica-por-conjuncion-de-dos-triedros-homenaje-a-leonardo
- Guggenheim Bilbao, “Oteiza: Mito y modernidad”: https://www.guggenheim-bilbao.eus/exposiciones/oteiza-mito-y-modernidad
- Escultura Urbana, “Variante ovoide de la desocupación de la esfera”: https://esculturaurbana.com/podescultura/variante-ovoide-de-la-desocupacion-de-la-esfera/
- Escultura Urbana, “Construcción vacía”: https://esculturaurbana.com/podescultura/construccion-vacia/
- Esculturas de Pamplona, fichas de las seis obras de la ruta: https://esculturas.pamplona.es/escultor/oteiza-jorge/
- Acción Cultural Española, “Oteiza y la estatuaria de Arantzazu”: https://www.accioncultural.es/es/oteiza-y-la-estatuaria-de-arantzazu
- Lizasoain Urcola, Joaquín (2017), *El muro de Jorge Oteiza. Un sistema para proyectar en el espacio*, tesis doctoral, UPV/EHU. Sin URL estable localizada.
- Pérez-Moreno, L. C. y López-Bahut, E. (2021), “Jorge Oteiza's de-occupation: towards an ascetic space in Spanish modern architecture (1948-60)”: https://zaguan.unizar.es/record/106159
- López-Bahut, Emma (2014), artículo sobre espacio receptivo y aislador metafísico: https://dialnet.unirioja.es/descarga/articulo/5599953.pdf
