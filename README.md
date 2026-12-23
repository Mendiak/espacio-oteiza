<div align="center">

# Espacio Oteiza

**Laboratorio cartográfico digital sobre el vacío y la desocupación espacial en la obra de Jorge Oteiza.**

Explora en un mapa interactivo las esculturas, monumentos públicos e intervenciones en el paisaje del escultor vasco **Jorge Oteiza (1908–2003)**.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MapLibre GL](https://img.shields.io/badge/MapLibre_GL-5-396CB2?style=for-the-badge&logo=maplibre&logoColor=white)](https://maplibre.org/)

[![Web](https://img.shields.io/badge/Ver_demo-espacio--oteiza.vercel.app-9B4A3A?style=for-the-badge&logo=vercel&logoColor=white)](https://espacio-oteiza.vercel.app)
[![Licencia](https://img.shields.io/badge/Licencia-GPL--3.0-1C1B19?style=for-the-badge&logo=gnu&logoColor=white)](LICENSE)

<br />

<img src="docs/screenshots/landing.webp" alt="Pantalla de entrada de Espacio Oteiza" width="860" />

</div>

---

## ✨ ¿Qué es?

**Espacio Oteiza** es un prototipo de investigación estética que geolocaliza las obras más significativas de Jorge Oteiza y las pone en relación con el territorio, el paisaje y su teoría del vacío. La aplicación combina un **mapa interactivo**, un **catálogo de obras** con fichas detalladas y un **panel sobre el proyecto**, todo disponible en **español, inglés y euskera**.

> Para Oteiza, la escultura no consiste en rellenar el espacio con masa, sino en desocuparlo. Su *Propósito Experimental* culminó en 1959 con la «caja vacía» o «caja metafísica»: un espacio protegido y cargado de energía espiritual donde el vacío se convierte en pura presencia activa.

## 🗺️ Características

- **Mapa interactivo** construido con MapLibre GL y teselas de CARTO / OpenStreetMap, con marcadores diferenciados por tipología.
- **Catálogo de 26 obras** clasificadas en tres categorías: obras construidas (18), intervenciones en el paisaje (2) y proyectos no realizados (6).
- **Filtros combinables** por territorio, espacialidad y material (acero, hierro, piedra, bronce).
- **Fichas de obra** con año, ubicación, coordenadas, materiales, descripción y obras relacionadas.
- **Internacionalización completa** (ES / EN / EU) con detección automática del idioma del navegador y rutas localizadas.
- **Tema claro y oscuro** con persistencia y respeto por las preferencias del sistema.
- **Animaciones cuidadas** con Framer Motion y soporte de `prefers-reduced-motion`.
- **SEO técnico**: metadatos localizados, `hreflang`, Open Graph, Twitter Cards, sitemap, robots y datos estructurados JSON-LD.
- **Accesibilidad**: navegación por teclado, estilos `focus-visible`, etiquetas ARIA y contraste cuidado.

<div align="center">
  <img src="docs/screenshots/map.webp" alt="Mapa interactivo con el archivo de obras y los filtros" width="860" />
</div>

## 🧱 Stack

| Capa | Tecnología |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI | [React 19](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/) |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com/) |
| Mapas | [MapLibre GL](https://maplibre.org/) + [react-map-gl](https://visgl.github.io/react-map-gl/) |
| Animación | [Framer Motion](https://motion.dev/) |
| Iconos | [Lucide](https://lucide.dev/) |
| Temas | [next-themes](https://github.com/pacocoursey/next-themes) |
| Tipografía | Etxeak (fuente propia en `public/fonts/`) |

## 🚀 Primeros pasos

Requisitos: **Node.js 20.9+** y npm.

```bash
# 1. Clona el repositorio
git clone https://github.com/Mendiak/espacio-oteiza.git
cd espacio-oteiza

# 2. Instala las dependencias
npm install

# 3. Levanta el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador. La raíz redirige a `/es`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la build de producción |
| `npm run start` | Sirve la build de producción |
| `npm run lint` | Ejecuta ESLint |

## 📁 Estructura del proyecto

```text
├── public/
│   ├── fonts/                  # Tipografía propia (Etxeak.ttf)
│   └── images/                 # Imágenes de las obras y retrato de Oteiza
├── docs/
│   └── screenshots/            # Capturas usadas en este README
├── src/
│   ├── app/
│   │   ├── [lang]/             # Rutas localizadas: inicio, obras, detalle, sobre
│   │   ├── globals.css         # Tokens de color, tema y estilos globales
│   │   ├── robots.ts           # Generación de robots.txt
│   │   └── sitemap.ts          # Sitemap multidioma con alternates
│   ├── components/             # Mapa, Sidebar, Filtros, Landing, paneles, cursor…
│   ├── data/
│   │   └── artworks.json       # Catálogo de obras (contenido trilingüe)
│   └── lib/
│       ├── artworks.ts         # Carga de datos, slugs y obras relacionadas
│       ├── filterArtworks.ts   # Lógica de filtrado
│       ├── i18n.ts             # Locales, textos de UI y metadatos
│       ├── seo.ts              # Alternates, Open Graph y JSON-LD
│       └── types.ts            # Tipos del dominio
├── next.config.ts
└── package.json
```

## 🛣️ Rutas e internacionalización

| Ruta | Contenido |
| --- | --- |
| `/` | Redirección a `/es` |
| `/[lang]` | Mapa interactivo y archivo de obras (`es`, `en`, `eu`) |
| `/[lang]/obras` | Catálogo completo de obras |
| `/[lang]/obras/[slug]` | Ficha individual de cada obra |
| `/[lang]/sobre` | Información sobre el proyecto y Jorge Oteiza |

Todo el contenido de las obras (`title`, `city`, `country`, `materials`, `description`) existe en los tres idiomas dentro de `src/data/artworks.json`. Los slugs se generan automáticamente a partir del título en español en `src/lib/artworks.ts`.

### Añadir una nueva obra

Añade un objeto al final de `src/data/artworks.json` siguiendo el tipo `Artwork` de `src/lib/types.ts`:

```json
{
  "id": "obra-27",
  "title_es": "…",
  "title_en": "…",
  "title_eu": "…",
  "year": "1958",
  "city_es": "…",
  "city_en": "…",
  "city_eu": "…",
  "country_es": "España",
  "country_en": "Spain",
  "country_eu": "Espainia",
  "latitude": 43.2636,
  "longitude": -2.9237,
  "image": "/images/archivo.webp",
  "materials_es": "…",
  "materials_en": "…",
  "materials_eu": "…",
  "material": ["steel"],
  "category": "built",
  "subtype": "monument",
  "description_es": "…",
  "description_en": "…",
  "description_eu": "…",
  "reference": "https://…"
}
```

La obra aparecerá automáticamente en el mapa, en el catálogo, en los filtros, en las rutas localizadas y en el sitemap.

## 🔍 SEO y datos estructurados

- Metadatos localizados por ruta con `canonical` y alternates `hreflang`.
- Open Graph y Twitter Cards con imagen de obra o retrato.
- `sitemap.xml` multidioma con imágenes y alternates por idioma.
- JSON-LD para `Person` (Jorge Oteiza), `WebSite`, `BreadcrumbList`, `VisualArtwork` / `Sculpture` e `ItemList`.

## ☁️ Despliegue

El proyecto está pensado para desplegarse en [Vercel](https://vercel.com/). Basta con importar el repositorio: la configuración de Next.js se detecta automáticamente y no requiere variables de entorno.

## 👤 Autor

**Mikel Aramendia** — [github.com/Mendiak](https://github.com/Mendiak)

## 📄 Licencia

Este proyecto se distribuye bajo la **GNU General Public License v3.0**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

Las imágenes de las obras y el retrato de Jorge Oteiza pertenecen a sus respectivos titulares y se incluyen con fines culturales y divulgativos.
